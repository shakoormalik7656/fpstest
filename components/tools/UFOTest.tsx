'use client'

import { useState, useRef, useEffect, useMemo, useSyncExternalStore } from 'react'

interface Lane {
  label: string
  fps: number
}

const BALL_SIZE   = 28
const TRACK_W_PCT = 0.96
const TRACK_H     = 56
const STD_RATES   = [50, 60, 75, 90, 100, 120, 144, 165, 200, 240, 280, 360, 480]

const SPEED_PRESETS = [480, 720, 960, 1440, 1920]

const FIXED_LANES: Lane[] = [
  { label: '30 FPS',  fps: 30  },
  { label: '60 FPS',  fps: 60  },
  { label: '120 FPS', fps: 120 },
  { label: '144 FPS', fps: 144 },
]

type GhostMode = 'dark' | 'light' | 'grey'
const GHOST_MODES: { id: GhostMode; label: string; bg: string; text: string }[] = [
  { id: 'dark',  label: 'Dark',  bg: '#0a0a0a', text: '#e8e8e8' },
  { id: 'light', label: 'Light', bg: '#f2f2f2', text: '#161616' },
  { id: 'grey',  label: 'Grey',  bg: '#808080', text: '#111111' },
]

type LaneMode = 'fixed' | 'refresh'

// Snap a measured Hz value to the closest standard refresh rate when within ~6%.
function snapHz(raw: number): number {
  let best = Math.round(raw)
  let bestDiff = Infinity
  for (const r of STD_RATES) {
    const diff = Math.abs(r - raw)
    if (diff < bestDiff) { bestDiff = diff; best = r }
  }
  return bestDiff / raw <= 0.06 ? best : Math.round(raw)
}

function median(values: number[]): number {
  if (values.length === 0) return 0
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

function refreshLanes(hz: number): Lane[] {
  return [
    { label: `${hz} FPS — your refresh rate`, fps: hz },
    { label: `${Math.round(hz / 2)} FPS — half`, fps: Math.round(hz / 2) },
    { label: `${Math.round(hz / 4)} FPS — quarter`, fps: Math.round(hz / 4) },
  ]
}

// prefers-reduced-motion is external browser state; read it through
// useSyncExternalStore so we never auto-start for those users.
function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}
const getReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const getReducedMotionServer = () => false

export default function UFOTest() {
  const [speed, setSpeed]           = useState(720) // pixels per second
  const [detectedHz, setDetectedHz] = useState<number | null>(null)
  const [running, setRunning]       = useState(true)
  const [userStarted, setUserStarted] = useState(false)
  const [ghost, setGhost]           = useState<GhostMode>('dark')
  const [laneMode, setLaneMode]     = useState<LaneMode>('fixed')
  const [copied, setCopied]         = useState(false)

  const prefersReduced = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, getReducedMotionServer)
  const active = userStarted || !prefersReduced
  const isPlaying = active && running

  const lanes = useMemo<Lane[]>(() => {
    if (laneMode === 'refresh' && detectedHz) return refreshLanes(detectedHz)
    return FIXED_LANES
  }, [laneMode, detectedHz])

  const containerRef  = useRef<HTMLDivElement>(null)
  const ballsRef      = useRef<(HTMLDivElement | null)[]>([])
  const lastTimesRef  = useRef<number[]>([])
  const posRef        = useRef<number[]>([])
  const speedRef      = useRef(speed)
  const deltasRef     = useRef<number[]>([])
  const lastFrameRef  = useRef(0)
  const lastHzCalcRef = useRef(0)
  const copyTimerRef  = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Keep the latest speed in a ref so the rAF loop reads it without restarting.
  useEffect(() => {
    speedRef.current = speed
  }, [speed])

  const ghostStyle = GHOST_MODES.find(g => g.id === ghost) ?? GHOST_MODES[0]

  // Single rAF loop. It writes transforms straight to the DOM (no per-frame
  // React state) to keep the main thread light and INP low; detectedHz is the
  // only state it sets, throttled to every 500ms.
  useEffect(() => {
    if (!isPlaying) return
    let raf = 0
    let cancelled = false

    lastFrameRef.current = 0
    lastTimesRef.current = lanes.map(() => 0)
    if (posRef.current.length !== lanes.length) {
      posRef.current = lanes.map((_, i) => posRef.current[i] ?? 0)
    }

    const loop = (ts: number) => {
      if (cancelled) return

      // Live refresh-rate detection from raw rAF frame intervals.
      if (lastFrameRef.current !== 0) {
        const d = ts - lastFrameRef.current
        if (d > 0 && d < 100) deltasRef.current.push(d)
        if (deltasRef.current.length > 180) deltasRef.current.shift()
      }
      lastFrameRef.current = ts
      if (ts - lastHzCalcRef.current >= 500 && deltasRef.current.length >= 10) {
        lastHzCalcRef.current = ts
        const med = median(deltasRef.current)
        if (med > 0) setDetectedHz(snapHz(1000 / med))
      }

      // Read layout once per frame, then only write transforms (no thrash).
      const width = containerRef.current?.clientWidth ?? 600
      const range = width * TRACK_W_PCT - BALL_SIZE

      for (let i = 0; i < lanes.length; i++) {
        const interval = 1000 / lanes[i].fps
        if (lastTimesRef.current[i] === 0) lastTimesRef.current[i] = ts
        const elapsed = ts - lastTimesRef.current[i]
        if (elapsed >= interval) {
          // Advance at a constant on-screen speed but only commit at this lane's
          // frame rate, so lower rates visibly jump further per update.
          lastTimesRef.current[i] = ts
          const next = posRef.current[i] + speedRef.current * (elapsed / 1000)
          posRef.current[i] = range > 0 ? next % range : 0
        }
        const el = ballsRef.current[i]
        if (el) el.style.transform = `translate(${posRef.current[i]}px, -50%)`
      }

      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    return () => { cancelled = true; cancelAnimationFrame(raf) }
  }, [isPlaying, lanes])

  useEffect(() => () => { if (copyTimerRef.current) clearTimeout(copyTimerRef.current) }, [])

  const shareResult = async () => {
    const url = 'https://fpstest.pro/tools/ufo-test'
    const summary = detectedHz
      ? `UFO Test: my display runs at about ${detectedHz}Hz, so frame rates above ${detectedHz} FPS can't look any smoother on it.`
      : `UFO Test: a browser motion test for comparing 30, 60, 120 and 144 FPS and checking ghosting.`
    try {
      await navigator.clipboard.writeText(`${summary}\nTry it: ${url}`)
      setCopied(true)
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard can be blocked (no permission / insecure context); ignore.
    }
  }

  // Dynamic, honest verdict above the lanes.
  let verdict: string
  if (!active) {
    verdict = 'Press Start to measure your refresh rate and compare the lanes.'
  } else if (detectedHz === null) {
    verdict = 'Measuring your refresh rate…'
  } else {
    verdict = `Your screen is running at ${detectedHz}Hz — lanes above ${detectedHz} FPS cannot look smoother on this display.`
  }

  // --- styles ---
  const PRIMARY_BTN: React.CSSProperties = {
    backgroundColor: 'var(--accent)', color: 'var(--bg-primary)',
    border: 'none', borderRadius: '0.5rem', padding: '0.75rem 1.75rem',
    fontSize: '0.9375rem', fontWeight: 700, cursor: 'pointer', minHeight: 44,
  }
  const toggleBtn = (isActive: boolean): React.CSSProperties => ({
    backgroundColor: isActive ? 'var(--accent)' : 'transparent',
    color: isActive ? 'var(--bg-primary)' : 'var(--text-secondary)',
    border: `1px solid ${isActive ? 'var(--accent)' : 'var(--border-color)'}`,
    borderRadius: '0.5rem', padding: '0.5rem 0.875rem',
    fontSize: '0.8125rem', fontWeight: 600, cursor: 'pointer',
    minHeight: 44, minWidth: 44, flex: '0 0 auto',
  })
  const GROUP: React.CSSProperties = { display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }
  const GROUP_LABEL: React.CSSProperties = {
    color: 'var(--text-muted)', fontSize: '0.6875rem', textTransform: 'uppercase',
    letterSpacing: '0.08em', textAlign: 'center', margin: '0 0 0.5rem',
  }

  return (
    <div style={{ backgroundColor: 'var(--bg-card)', padding: '1.5rem 1rem', overflowX: 'hidden' }} ref={containerRef}>
      {/* Detected refresh rate verdict */}
      <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.6875rem', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 0.25rem' }}>
          Your detected refresh rate
        </p>
        <p style={{ color: 'var(--accent)', fontSize: '2rem', fontWeight: 800, fontFamily: 'var(--font-space-grotesk, monospace)', margin: 0, lineHeight: 1 }}>
          {active ? (detectedHz ? `${detectedHz} Hz` : 'measuring…') : '—'}
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.8125rem', lineHeight: 1.5, margin: '0.5rem auto 0', maxWidth: '460px' }}>
          {verdict}
        </p>
      </div>

      {/* Lanes band — background changes with ghosting mode so trails and
          overdrive halos are visible on each */}
      <div style={{
        backgroundColor: ghostStyle.bg,
        borderRadius: '0.5rem',
        padding: '1rem 0.75rem',
        marginBottom: '1.25rem',
        border: '1px solid var(--border-color)',
        display: 'flex', flexDirection: 'column', gap: '1rem',
      }}>
        {lanes.map((lane, i) => (
          <div key={`${laneMode}-${lane.label}`}>
            <p style={{ color: ghostStyle.text, fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.375rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {lane.label}
            </p>
            <div style={{
              position: 'relative', height: `${TRACK_H}px`,
              borderRadius: '0.375rem',
              overflow: 'hidden',
              border: `1px solid ${ghost === 'light' ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.15)'}`,
            }}>
              <div
                ref={el => { ballsRef.current[i] = el }}
                style={{
                  position: 'absolute',
                  left: 0,
                  top: '50%',
                  transform: 'translate(0px, -50%)',
                  willChange: 'transform',
                  width: BALL_SIZE,
                  height: BALL_SIZE,
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent)',
                  boxShadow: '0 0 8px var(--accent), 0 0 16px var(--accent)',
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.125rem', maxWidth: '520px', margin: '0 auto' }}>
        {/* Lane mode */}
        <div>
          <p style={GROUP_LABEL}>Lanes</p>
          <div style={GROUP}>
            <button style={toggleBtn(laneMode === 'fixed')} onClick={() => setLaneMode('fixed')}>Fixed rates</button>
            <button
              style={toggleBtn(laneMode === 'refresh')}
              onClick={() => setLaneMode('refresh')}
              disabled={!detectedHz}
              title={!detectedHz ? 'Measuring your refresh rate first' : undefined}
            >
              My refresh rate
            </button>
          </div>
        </div>

        {/* Ghosting background */}
        <div>
          <p style={GROUP_LABEL}>Ghosting background</p>
          <div style={GROUP}>
            {GHOST_MODES.map(mode => (
              <button key={mode.id} style={toggleBtn(ghost === mode.id)} onClick={() => setGhost(mode.id)}>
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {/* Speed presets */}
        <div>
          <p style={GROUP_LABEL}>Speed: {speed} px/s</p>
          <div style={GROUP}>
            {SPEED_PRESETS.map(p => (
              <button key={p} style={toggleBtn(speed === p)} onClick={() => setSpeed(p)}>{p}</button>
            ))}
          </div>
          <input
            type="range"
            aria-label="UFO speed in pixels per second"
            min={240}
            max={1920}
            step={120}
            value={speed}
            onChange={e => setSpeed(Number(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--accent)', cursor: 'pointer', marginTop: '0.75rem' }}
          />
        </div>

        {/* Play / pause + share */}
        <div style={{ ...GROUP, gap: '0.75rem' }}>
          {active ? (
            <button style={PRIMARY_BTN} onClick={() => setRunning(r => !r)}>
              {running ? 'Pause' : 'Resume'}
            </button>
          ) : (
            <button style={PRIMARY_BTN} onClick={() => setUserStarted(true)}>Start</button>
          )}
          <button
            style={{
              ...PRIMARY_BTN,
              backgroundColor: 'transparent',
              color: 'var(--accent)',
              border: '1px solid var(--accent)',
            }}
            onClick={shareResult}
          >
            {copied ? 'Copied!' : 'Copy result'}
          </button>
        </div>
      </div>
    </div>
  )
}
