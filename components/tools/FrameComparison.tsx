'use client'

import { useState, useRef, useEffect } from 'react'

const FPS_OPTIONS = [30, 60, 120, 144, 240]
const STD_RATES   = [50, 60, 75, 90, 100, 120, 144, 165, 200, 240, 280, 360, 480]

// Preset matchups for the most searched "vs" queries. Buttons set both panels.
const PRESETS: { label: string; a: number; b: number }[] = [
  { label: '30 vs 60',   a: 30,  b: 60  },
  { label: '60 vs 120',  a: 60,  b: 120 },
  { label: '60 vs 144',  a: 60,  b: 144 },
  { label: '120 vs 240', a: 120, b: 240 },
]

// Short, honest "which should you pick" guidance per preset pair. Keyed by the
// sorted "lo-hi" pair so it matches regardless of panel order.
const GUIDANCE: Record<string, string> = {
  '30-60':   'The most obvious upgrade there is. 60 FPS halves the time each frame stays on screen versus 30, so motion stops looking choppy. Pick 60 for anything interactive; 30 is for slower console or cinematic games. Any 60Hz or faster screen can show the difference.',
  '60-120':  'A clear step up in smoothness that most people notice right away, especially in fast motion. Worth it for action and shooter games. You need a 120Hz (or higher) display to actually see it; on a 60Hz screen both panels look identical.',
  '60-144':  'The upgrade most gamers make with their first gaming monitor. 144 FPS feels noticeably sharper and more connected than 60. You must have a 144Hz display to benefit; on a 60Hz screen the 144 panel cannot show its extra frames.',
  '120-240': 'A subtle, diminishing-returns jump that mainly helps competitive FPS players chasing the lowest motion blur. Casual players rarely see it. It needs a true 240Hz display, which is a demanding and pricier setup.',
}

function pairKey(a: number, b: number): string {
  const [lo, hi] = a < b ? [a, b] : [b, a]
  return `${lo}-${hi}`
}

// Ball speed in pixels per second — constant regardless of the panel's frame
// rate, so the only visible difference between panels is update smoothness.
const BALL_VX = 150
const BALL_VY = 120

// Snap a measured Hz value to the closest standard refresh rate when it is within ~6%.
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

interface Ball {
  x: number
  y: number
  vx: number
  vy: number
}

interface PanelProps {
  fps: number
  label: string
  detectedHz: number | null
}

function Panel({ fps, label, detectedHz }: PanelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef    = useRef<number | null>(null)
  const ballRef   = useRef<Ball>({ x: 60, y: 60, vx: BALL_VX, vy: BALL_VY })
  const lastRef   = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const interval = 1000 / fps
    lastRef.current = 0

    const draw = (ts: number) => {
      rafRef.current = requestAnimationFrame(draw)
      if (lastRef.current === 0) { lastRef.current = ts; return }
      const elapsed = ts - lastRef.current
      if (elapsed < interval) return
      lastRef.current = ts

      const { width, height } = canvas
      const b = ballRef.current
      // Move by real elapsed time so every panel travels at the same speed;
      // lower frame rates simply commit position updates less often.
      const dt = Math.min(elapsed, 100) / 1000
      b.x += b.vx * dt
      b.y += b.vy * dt

      const r = 18
      if (b.x - r <= 0 || b.x + r >= width)  b.vx *= -1
      if (b.y - r <= 0 || b.y + r >= height) b.vy *= -1
      b.x = Math.max(r, Math.min(width - r, b.x))
      b.y = Math.max(r, Math.min(height - r, b.y))

      ctx.fillStyle = '#111111'
      ctx.fillRect(0, 0, width, height)

      ctx.shadowColor = '#00ff88'
      ctx.shadowBlur  = 12
      ctx.beginPath()
      ctx.arc(b.x, b.y, r, 0, Math.PI * 2)
      ctx.fillStyle = '#00ff88'
      ctx.fill()
      ctx.shadowBlur = 0
    }

    rafRef.current = requestAnimationFrame(draw)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [fps])

  const capped = detectedHz !== null && fps > detectedHz

  return (
    <div style={{ minWidth: 0 }}>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textAlign: 'center', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
        {label}
      </p>
      <div style={{ color: 'var(--accent)', fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800, textAlign: 'center', lineHeight: 1, marginBottom: '0.75rem', fontFamily: 'var(--font-space-grotesk, monospace)' }}>
        {fps} FPS
      </div>
      <canvas
        ref={canvasRef}
        width={600}
        height={380}
        style={{ width: '100%', height: 'auto', borderRadius: '0.5rem', border: '1px solid var(--border-color)', display: 'block' }}
      />
      <p style={{
        color: capped ? '#ffaa00' : 'var(--text-muted)',
        fontSize: '0.75rem', textAlign: 'center', lineHeight: 1.5,
        margin: '0.5rem 0 0', minHeight: '2.25em',
      }}>
        {capped
          ? `Actually renders at ~${detectedHz} FPS — limited by your ${detectedHz}Hz display`
          : ' '}
      </p>
    </div>
  )
}

export default function FrameComparison() {
  const [leftFps,  setLeftFps]    = useState(60)
  const [rightFps, setRightFps]   = useState(144)
  const [detectedHz, setDetectedHz] = useState<number | null>(null)
  const [copied, setCopied]       = useState(false)

  const rafRef        = useRef<number | null>(null)
  const deltasRef     = useRef<number[]>([])
  const lastFrameRef  = useRef(0)
  const lastCalcRef   = useRef(0)

  // Shareable state: read ?a= and ?b= from the URL once on mount. Only values
  // that are real options are accepted, so the canonical clean URL still owns
  // indexing and no junk state can be injected.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const a = Number(params.get('a'))
    const b = Number(params.get('b'))
    const hasA = FPS_OPTIONS.includes(a)
    const hasB = FPS_OPTIONS.includes(b)
    if (!hasA && !hasB) return
    // Apply after mount (not synchronously in the effect body) to avoid a
    // cascading render; the panels pick up the shared state a frame later.
    const id = requestAnimationFrame(() => {
      if (hasA) setLeftFps(a)
      if (hasB) setRightFps(b)
    })
    return () => cancelAnimationFrame(id)
  }, [])

  const applyPreset = (a: number, b: number) => { setLeftFps(a); setRightFps(b); setCopied(false) }

  const copyLink = () => {
    const url = `${window.location.origin}/tools/frame-comparison?a=${leftFps}&b=${rightFps}`
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).then(
        () => { setCopied(true); setTimeout(() => setCopied(false), 2000) },
        () => setCopied(false),
      )
    }
  }

  // Detect the display refresh rate from raw rAF intervals so we can tell
  // users when a panel's requested frame rate exceeds what their screen shows.
  useEffect(() => {
    const loop = (ts: number) => {
      rafRef.current = requestAnimationFrame(loop)
      if (lastFrameRef.current !== 0) {
        const d = ts - lastFrameRef.current
        if (d > 0 && d < 100) deltasRef.current.push(d)
        if (deltasRef.current.length > 180) deltasRef.current.shift()
      }
      lastFrameRef.current = ts
      if (ts - lastCalcRef.current >= 500 && deltasRef.current.length >= 10) {
        lastCalcRef.current = ts
        const med = median(deltasRef.current)
        if (med > 0) setDetectedHz(snapHz(1000 / med))
      }
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [])

  const ratio = (Math.max(leftFps, rightFps) / Math.min(leftFps, rightFps)).toFixed(1)
  const [higher, lower] = leftFps > rightFps ? [leftFps, rightFps] : [rightFps, leftFps]

  const SEL: React.CSSProperties = {
    backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)',
    border: '1px solid var(--border-color)', borderRadius: '0.375rem',
    padding: '0.375rem 0.625rem', fontSize: '0.875rem', cursor: 'pointer', width: '100%',
  }

  return (
    <div style={{ backgroundColor: 'var(--bg-card)', padding: '2rem 1rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', margin: 0 }}>
          Your detected refresh rate:{' '}
          <span style={{ color: 'var(--accent)', fontWeight: 700 }}>
            {detectedHz ? `${detectedHz} Hz` : 'measuring…'}
          </span>
        </p>
      </div>

      {/* Preset matchups */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center', marginBottom: '1.25rem' }}>
        {PRESETS.map(p => {
          const active = pairKey(leftFps, rightFps) === pairKey(p.a, p.b)
          return (
            <button
              key={p.label}
              onClick={() => applyPreset(p.a, p.b)}
              style={{
                backgroundColor: active ? 'var(--accent)' : 'transparent',
                color: active ? 'var(--bg-primary)' : 'var(--text-secondary)',
                border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                borderRadius: '0.5rem', padding: '0.4rem 0.875rem',
                fontSize: '0.8125rem', fontWeight: 700, cursor: 'pointer',
              }}
            >
              {p.label}
            </button>
          )
        })}
        <button
          onClick={copyLink}
          style={{
            backgroundColor: 'transparent', color: 'var(--text-secondary)',
            border: '1px solid var(--border-color)', borderRadius: '0.5rem',
            padding: '0.4rem 0.875rem', fontSize: '0.8125rem', fontWeight: 600, cursor: 'pointer',
          }}
        >
          {copied ? 'Link copied ✓' : 'Copy link'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
        <div style={{ minWidth: 0 }}>
          <label style={{ color: 'var(--text-muted)', fontSize: '0.75rem', display: 'block', marginBottom: '0.375rem' }}>Left Panel</label>
          <select style={SEL} value={leftFps} onChange={e => setLeftFps(Number(e.target.value))}>
            {FPS_OPTIONS.map(f => <option key={f} value={f}>{f} FPS</option>)}
          </select>
        </div>
        <div style={{ minWidth: 0 }}>
          <label style={{ color: 'var(--text-muted)', fontSize: '0.75rem', display: 'block', marginBottom: '0.375rem' }}>Right Panel</label>
          <select style={SEL} value={rightFps} onChange={e => setRightFps(Number(e.target.value))}>
            {FPS_OPTIONS.map(f => <option key={f} value={f}>{f} FPS</option>)}
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1.5rem', marginBottom: '1rem' }}>
        <Panel fps={leftFps}  label="Left"  detectedHz={detectedHz} />
        <Panel fps={rightFps} label="Right" detectedHz={detectedHz} />
      </div>

      {leftFps !== rightFps && (
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center', margin: '0 0 0.75rem' }}>
          <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{higher} FPS</span> updates{' '}
          <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{ratio}x</span> more often than{' '}
          <span style={{ fontWeight: 600 }}>{lower} FPS</span>
        </p>
      )}

      {GUIDANCE[pairKey(leftFps, rightFps)] && (
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem', textAlign: 'center', lineHeight: 1.6, maxWidth: '620px', margin: '0 auto 0.75rem' }}>
          <strong style={{ color: 'var(--text-primary)' }}>Which should you pick?</strong>{' '}
          {GUIDANCE[pairKey(leftFps, rightFps)]}
        </p>
      )}

      <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textAlign: 'center', lineHeight: 1.6, maxWidth: '560px', margin: '0 auto' }}>
        This is a simulation rendered on your one screen. Your display can only show up to its
        own refresh rate, so a panel set above your detected Hz cannot look smoother than one
        at your refresh rate. To see true 144 FPS you need a 144Hz display.
      </p>
    </div>
  )
}
