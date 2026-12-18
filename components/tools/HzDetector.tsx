'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'

type GameState = 'idle' | 'running' | 'finished'

// Common panel refresh rates the verdict snaps to. Kept deliberately short so a
// reading is only called a "120Hz display" when it genuinely sits on one.
const COMMON_RATES = [60, 75, 90, 120, 144, 165, 240]
const MEASURE_DURATION = 5000
// Frame intervals longer than this almost always mean the tab was throttled or
// paused, so they are dropped rather than skewing the median and jitter.
const MAX_FRAME_GAP_MS = 250
// Points plotted on the frame-time graph. Longer runs are downsampled to this.
const MAX_GRAPH_POINTS = 150

interface RunResult {
  id: number
  medianHz: number   // 2 decimals
  avgHz: number      // 2 decimals
  jitter: number     // std dev of frame intervals, ms, 2 decimals
  rated: number      // nearest common rate
  status: 'match' | 'below' | 'nonstandard'
  samples: number
}

function median(values: number[]): number {
  if (values.length === 0) return 0
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

function stdDev(values: number[]): number {
  if (values.length < 2) return 0
  const mean = values.reduce((a, b) => a + b, 0) / values.length
  const variance = values.reduce((acc, v) => acc + (v - mean) ** 2, 0) / values.length
  return Math.sqrt(variance)
}

// Snap the measured Hz to the nearest common rate and judge honestly: a clear
// match, a reading that sits below its nearest rate (something is capping it),
// or a value that lands on no standard rate at all (VRR / throttling).
function verdict(medianHz: number): { rated: number; status: RunResult['status'] } {
  let rated = COMMON_RATES[0]
  let best = Infinity
  for (const r of COMMON_RATES) {
    const d = Math.abs(r - medianHz)
    if (d < best) { best = d; rated = r }
  }
  if (rated > 0 && best / rated <= 0.04) return { rated, status: 'match' }
  if (medianHz < rated) return { rated, status: 'below' }
  return { rated, status: 'nonstandard' }
}

function round2(n: number): number {
  return Math.round(n * 100) / 100
}

interface TooltipPayload { value: number }
function FrameTooltip({ active, payload }: { active?: boolean; payload?: TooltipPayload[] }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{ backgroundColor: '#1a1a1a', padding: '0.375rem 0.75rem', borderRadius: '0.375rem', fontSize: '0.8125rem' }}>
      <span style={{ color: '#00ff88' }}>{payload[0].value} ms</span>
    </div>
  )
}

// A single-frame-per-step moving block. Under a phone slow-motion video every
// displayed frame should advance the block by exactly one cell; a gap means a
// dropped/skipped frame. Honest about its limits in the copy below.
function FrameSkipPattern() {
  const CELLS = 24
  const [pos, setPos] = useState(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    let i = 0
    const loop = () => {
      i = (i + 1) % CELLS
      setPos(i)
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [])

  return (
    <div style={{ display: 'flex', gap: 2, width: '100%' }}>
      {Array.from({ length: CELLS }).map((_, i) => (
        <div
          key={i}
          style={{
            flex: 1, height: '2.5rem', borderRadius: '0.25rem',
            backgroundColor: i === pos ? 'var(--accent)' : 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
          }}
        />
      ))}
    </div>
  )
}

export default function HzDetector() {
  const [gameState, setGameState] = useState<GameState>('idle')
  const [timeLeft, setTimeLeft]   = useState(5)
  const [result, setResult]       = useState<RunResult | null>(null)
  const [history, setHistory]     = useState<RunResult[]>([])
  const [graphData, setGraphData] = useState<{ i: number; ms: number }[]>([])
  const [skipCheck, setSkipCheck] = useState(false)

  const rafRef      = useRef<number | null>(null)
  const startTime   = useRef(0)
  const lastTsRef   = useRef(0)
  const intervals   = useRef<number[]>([])
  const lastTickRef = useRef(5)
  const runIdRef    = useRef(0)

  const cancel = useCallback(() => {
    if (rafRef.current !== null) { cancelAnimationFrame(rafRef.current); rafRef.current = null }
  }, [])

  useEffect(() => () => cancel(), [cancel])

  // Abort if the tab is hidden mid-run; rAF pauses in background tabs and the
  // result would be contaminated.
  useEffect(() => {
    if (gameState !== 'running') return
    const onVisibility = () => {
      if (document.hidden) { cancel(); setGameState('idle') }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [gameState, cancel])

  const startTest = useCallback(() => {
    cancel()
    intervals.current = []
    startTime.current = 0
    lastTsRef.current = 0
    lastTickRef.current = 5
    setTimeLeft(5)
    setGameState('running')

    const loop = (ts: number) => {
      if (!startTime.current) { startTime.current = ts; lastTsRef.current = ts }
      else {
        const dt = ts - lastTsRef.current
        lastTsRef.current = ts
        if (dt > 0 && dt < MAX_FRAME_GAP_MS) intervals.current.push(dt)
      }

      const elapsed = ts - startTime.current
      const tl = Math.max(0, Math.ceil((MEASURE_DURATION - elapsed) / 1000))
      if (tl !== lastTickRef.current) { lastTickRef.current = tl; setTimeLeft(tl) }

      if (elapsed >= MEASURE_DURATION) {
        const ivs = intervals.current
        const medInt = median(ivs)
        const avgInt = ivs.length ? ivs.reduce((a, b) => a + b, 0) / ivs.length : 0
        const medianHz = medInt > 0 ? round2(1000 / medInt) : 0
        const avgHz = avgInt > 0 ? round2(1000 / avgInt) : 0
        const jitter = round2(stdDev(ivs))
        const { rated, status } = verdict(medianHz)

        const run: RunResult = {
          id: ++runIdRef.current,
          medianHz, avgHz, jitter, rated, status,
          samples: ivs.length,
        }

        // Downsample the per-frame intervals for a readable graph.
        const step = Math.max(1, Math.ceil(ivs.length / MAX_GRAPH_POINTS))
        const points: { i: number; ms: number }[] = []
        for (let i = 0; i < ivs.length; i += step) {
          points.push({ i: points.length, ms: round2(ivs[i]) })
        }

        setResult(run)
        setGraphData(points)
        setHistory(prev => [run, ...prev].slice(0, 6))
        setGameState('finished')
        return
      }

      rafRef.current = requestAnimationFrame(loop)
    }

    rafRef.current = requestAnimationFrame(loop)
  }, [cancel])

  const reset = useCallback(() => { cancel(); setGameState('idle') }, [cancel])

  const BTN: React.CSSProperties = {
    backgroundColor: 'var(--accent)', color: 'var(--bg-primary)',
    border: 'none', borderRadius: '0.5rem', padding: '0.875rem 2.5rem',
    fontSize: '1rem', fontWeight: 700, cursor: 'pointer',
  }
  const BTN_GHOST: React.CSSProperties = {
    backgroundColor: 'transparent', color: 'var(--text-secondary)',
    border: '1px solid var(--border-color)', borderRadius: '0.5rem',
    padding: '0.75rem 1.5rem', fontSize: '0.875rem', fontWeight: 600, cursor: 'pointer',
  }
  const CARD: React.CSSProperties = {
    backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)',
    borderRadius: '0.5rem', padding: '0.875rem 1rem', textAlign: 'center',
  }

  const verdictText = (r: RunResult): string => {
    if (r.status === 'match')
      return `Running at ${r.medianHz}Hz — this is a ${r.rated}Hz display.`
    if (r.status === 'below')
      return `Running at ${r.medianHz}Hz, below the nearest standard rate of ${r.rated}Hz. Something upstream is likely capping your refresh rate — see the fixes below.`
    return `Running at ${r.medianHz}Hz, which does not match a common refresh rate. Variable refresh rate (G-Sync / FreeSync) or browser throttling can cause this.`
  }
  const verdictColor = (r: RunResult): string =>
    r.status === 'match' ? 'var(--accent)' : r.status === 'below' ? '#ffaa00' : '#ffaa00'

  return (
    <div style={{ backgroundColor: 'var(--bg-card)', padding: '2.5rem 1rem', minHeight: '55vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

      {gameState === 'idle' && (
        <div style={{ textAlign: 'center', maxWidth: '520px' }}>
          <p style={{ color: 'var(--text-primary)', fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.75rem' }}>Refresh Rate Test</p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', lineHeight: 1.65, marginBottom: '2rem' }}>
            Samples your browser&apos;s frame timing for 5 seconds, then reports your median refresh
            rate to two decimals, timing jitter, and whether it matches a standard panel rate.
            Because browsers sync rendering to your screen, this normally equals your display&apos;s
            real refresh rate. No software needed.
          </p>
          <button onClick={startTest} style={BTN}>Start Refresh Rate Test</button>
          {history.length > 0 && (
            <div style={{ marginTop: '2rem' }}>
              <RunHistory history={history} />
            </div>
          )}
        </div>
      )}

      {gameState === 'running' && (
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.5rem' }}>
            Measuring...
          </p>
          <div style={{ color: 'var(--accent)', fontSize: 'clamp(5rem, 18vw, 8rem)', fontWeight: 800, lineHeight: 1, fontFamily: 'var(--font-space-grotesk, monospace)', marginBottom: '0.5rem' }}>
            {timeLeft}
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>seconds remaining — keep this tab active</p>
        </div>
      )}

      {gameState === 'finished' && result && (
        <div style={{ textAlign: 'center', maxWidth: '640px', width: '100%' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.5rem' }}>
            Your Refresh Rate
          </p>
          <div style={{ color: 'var(--accent)', fontSize: 'clamp(3.5rem, 13vw, 6.5rem)', fontWeight: 800, lineHeight: 1, fontFamily: 'var(--font-space-grotesk, monospace)', marginBottom: '0.5rem' }}>
            {result.medianHz}<span style={{ fontSize: '0.35em', marginLeft: '0.15em' }}>Hz</span>
          </div>
          <p style={{ color: verdictColor(result), fontSize: '0.9375rem', fontWeight: 600, lineHeight: 1.5, marginBottom: '1.5rem', maxWidth: '460px', marginLeft: 'auto', marginRight: 'auto' }}>
            {verdictText(result)}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div style={CARD}>
              <p style={LABEL}>Median Hz</p>
              <p style={VALUE}>{result.medianHz}</p>
            </div>
            <div style={CARD}>
              <p style={LABEL}>Average Hz</p>
              <p style={VALUE}>{result.avgHz}</p>
            </div>
            <div style={CARD}>
              <p style={LABEL}>Jitter</p>
              <p style={VALUE}>{result.jitter}ms</p>
            </div>
            <div style={CARD}>
              <p style={LABEL}>Frames</p>
              <p style={VALUE}>{result.samples}</p>
            </div>
          </div>

          {graphData.length > 2 && (
            <div style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.6875rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem', textAlign: 'center' }}>
                Frame time across the run
              </p>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={graphData} margin={{ top: 8, right: 52, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="var(--border-color)" strokeOpacity={0.5} vertical={false} />
                  <XAxis dataKey="i" hide />
                  <YAxis
                    tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
                    axisLine={false} tickLine={false} width={40}
                    domain={[0, (dataMax: number) => Math.ceil(dataMax * 1.2)]}
                    tickFormatter={(v: number) => `${v}ms`}
                  />
                  <Tooltip content={<FrameTooltip />} cursor={{ stroke: 'var(--border-color)', strokeWidth: 1 }} />
                  {result.medianHz > 0 && (
                    <ReferenceLine
                      y={round2(1000 / result.medianHz)}
                      stroke="#00ff88" strokeDasharray="4 4"
                      label={{ value: 'median', position: 'right', fill: '#00ff88', fontSize: 10 }}
                    />
                  )}
                  <Line type="monotone" dataKey="ms" stroke="#00ff88" strokeWidth={2} dot={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', lineHeight: 1.6, marginTop: '0.5rem' }}>
                Each point is one rendered frame. A flat line near the median is healthy; tall spikes
                are long frames (stutter). Lower jitter means more consistent pacing.
              </p>
            </div>
          )}

          {history.length > 1 && <RunHistory history={history} />}

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            <button onClick={startTest} style={BTN}>Test Again</button>
            <button onClick={reset} style={BTN_GHOST}>Reset</button>
          </div>
        </div>
      )}

      {/* Frame-skipping check — available in idle and finished states */}
      {gameState !== 'running' && (
        <div style={{ width: '100%', maxWidth: '640px', marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
          <button
            onClick={() => setSkipCheck(s => !s)}
            style={{ ...BTN_GHOST, width: '100%' }}
          >
            {skipCheck ? 'Hide frame-skipping check' : 'Show frame-skipping check'}
          </button>
          {skipCheck && (
            <div style={{ marginTop: '1.25rem' }}>
              <FrameSkipPattern />
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8125rem', lineHeight: 1.65, marginTop: '1rem' }}>
                The highlighted block steps forward by exactly one cell on every rendered frame.
                Record this strip with your phone&apos;s slow-motion camera (240fps or higher), then
                play it back frame by frame: if the block ever jumps two or more cells between
                displayed frames, your screen or browser is skipping frames. Honest limit: a browser
                cannot see what the panel physically shows, so a slow-motion photo of the screen is
                the only reliable way to confirm skipping. Steady readings and low jitter above are a
                good sign, but they are not proof on their own.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

const LABEL: React.CSSProperties = {
  color: 'var(--text-muted)', fontSize: '0.6875rem', textTransform: 'uppercase',
  letterSpacing: '0.08em', marginBottom: '0.375rem',
}
const VALUE: React.CSSProperties = {
  color: 'var(--text-primary)', fontWeight: 700, fontSize: '1.25rem',
  fontFamily: 'var(--font-space-grotesk, monospace)',
}

function RunHistory({ history }: { history: RunResult[] }) {
  const TH: React.CSSProperties = { color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.6875rem', textTransform: 'uppercase', letterSpacing: '0.06em', padding: '0.375rem 0.625rem', textAlign: 'left' }
  const TD: React.CSSProperties = { color: 'var(--text-secondary)', fontSize: '0.8125rem', padding: '0.375rem 0.625rem', borderTop: '1px solid var(--border-color)' }
  return (
    <div style={{ textAlign: 'left' }}>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.6875rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem', textAlign: 'center' }}>
        This session&apos;s runs
      </p>
      <div style={{ overflowX: 'auto', border: '1px solid var(--border-color)', borderRadius: '0.5rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '320px' }}>
          <thead>
            <tr>
              <th style={TH}>Run</th>
              <th style={TH}>Median Hz</th>
              <th style={TH}>Jitter</th>
              <th style={TH}>Verdict</th>
            </tr>
          </thead>
          <tbody>
            {history.map((r, i) => (
              <tr key={r.id}>
                <td style={TD}>{history.length - i}</td>
                <td style={{ ...TD, color: 'var(--accent)', fontWeight: 700 }}>{r.medianHz}</td>
                <td style={TD}>{r.jitter}ms</td>
                <td style={TD}>{r.status === 'match' ? `${r.rated}Hz` : r.status === 'below' ? `below ${r.rated}Hz` : 'non-standard'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.6875rem', marginTop: '0.5rem', textAlign: 'center' }}>
        Kept in memory for this session only. Change a setting, retest, and compare.
      </p>
    </div>
  )
}
