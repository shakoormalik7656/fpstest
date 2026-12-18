'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { Target } from 'lucide-react'

type GameState = 'idle' | 'running' | 'finished'
type Duration = 10 | 30

interface BenchStats {
  current: number
  average: number
  min: number
  max: number
  onePercentLow: number
  worstFrame: number
  frameTime: number
  p95: number
  p99: number
  dropped: number
  jitter: number
  stability: number
  score: number
  totalFrames: number
  duration: Duration
  timeLeft: number
}

interface Rating { label: string; color: string; bg: string }
interface RunRecord { id: number; average: number; onePercentLow: number; dropped: number; score: number; duration: Duration }

const UPDATE_INTERVAL_MS    = 500
const MAX_FRAME_GAP_MS      = 1000 // ignore gaps from an inactive/backgrounded tab
const MAX_VALID_INTERVAL_MS = 1500

const DEFAULT_STATS: BenchStats = {
  current: 0, average: 0, min: 0, max: 0,
  onePercentLow: 0, worstFrame: 0, frameTime: 0,
  p95: 0, p99: 0, dropped: 0,
  jitter: 0, stability: 100, score: 0,
  totalFrames: 0, duration: 10, timeLeft: 10,
}

function median(values: number[]): number {
  if (values.length === 0) return 0
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

function calcStability(readings: number[]): number {
  if (readings.length < 2) return 100
  const mean = readings.reduce((a, b) => a + b, 0) / readings.length
  if (mean === 0) return 100
  const variance = readings.reduce((acc, v) => acc + (v - mean) ** 2, 0) / readings.length
  return Math.max(0, Math.round(100 - (Math.sqrt(variance) / mean) * 100))
}

// Average FPS of the slowest `fraction` of frames (the standard "1% low" metric).
function lowFps(frameTimes: number[], fraction: number): number {
  if (frameTimes.length === 0) return 0
  const sorted = [...frameTimes].sort((a, b) => b - a)
  const count = Math.max(1, Math.floor(sorted.length * fraction))
  const worst = sorted.slice(0, count)
  const avgMs = worst.reduce((a, b) => a + b, 0) / worst.length
  return avgMs > 0 ? Math.round(1000 / avgMs) : 0
}

function worstFrameFps(frameTimes: number[]): number {
  if (frameTimes.length === 0) return 0
  const worstMs = Math.max(...frameTimes)
  return worstMs > 0 ? Math.round(1000 / worstMs) : 0
}

function meanFrameTime(frameTimes: number[]): number {
  if (frameTimes.length === 0) return 0
  const avg = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length
  return Math.round(avg * 10) / 10
}

// Nth percentile frame time in milliseconds (higher = worse): sort ascending
// and read the value at the percentile position.
function percentileFrameTime(frameTimes: number[], p: number): number {
  if (frameTimes.length === 0) return 0
  const sorted = [...frameTimes].sort((a, b) => a - b)
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil(p * sorted.length) - 1))
  return Math.round(sorted[idx] * 10) / 10
}

// Count dropped frames honestly: any interval longer than 1.5x the median frame
// time is treated as missed refreshes, and we add how many whole frames fit in
// the gap. On a healthy run this is 0.
function droppedFrames(frameTimes: number[]): number {
  if (frameTimes.length < 2) return 0
  const expected = median(frameTimes)
  if (expected <= 0) return 0
  let dropped = 0
  for (const dt of frameTimes) {
    if (dt > expected * 1.5) dropped += Math.round(dt / expected) - 1
  }
  return dropped
}

function calcJitter(frameTimes: number[]): number {
  if (frameTimes.length < 2) return 0
  let sum = 0
  for (let i = 1; i < frameTimes.length; i++) sum += Math.abs(frameTimes[i] - frameTimes[i - 1])
  return Math.round((sum / (frameTimes.length - 1)) * 10) / 10
}

function calcScore(average: number, onePercentLow: number): number {
  if (average <= 0) return 0
  const fpsScore = Math.min(60, (average / 144) * 60)
  const consistency = Math.min(40, (onePercentLow / average) * 40)
  return Math.max(0, Math.min(100, Math.round(fpsScore + consistency)))
}

function getRating(fps: number): Rating {
  if (fps >= 110) return { label: 'Excellent: Ultra smooth gaming',         color: '#00ff88', bg: '#0d1f15' }
  if (fps >= 60)  return { label: 'Good: Smooth for most games',            color: '#aaff00', bg: '#141a00' }
  if (fps >= 30)  return { label: 'Average: May feel choppy in fast games', color: '#ffaa00', bg: '#1f1500' }
  return           { label: 'Low: Close background apps and retry',         color: '#ff4444', bg: '#1f0d0d' }
}

const CARD_STYLE: React.CSSProperties = {
  backgroundColor: 'var(--bg-card)', border: '1px solid #1e3a2a',
  borderRadius: '0.5rem', padding: '0.875rem 1rem', textAlign: 'center',
}
const LABEL_STYLE: React.CSSProperties = {
  color: 'var(--text-muted)', fontSize: '0.6875rem', textTransform: 'uppercase',
  letterSpacing: '0.08em', marginBottom: '0.375rem',
}
const VALUE_STYLE: React.CSSProperties = {
  color: 'var(--text-primary)', fontSize: '1.125rem', fontWeight: 600,
  fontFamily: 'var(--font-space-grotesk, monospace)',
}
const BTN_STYLE: React.CSSProperties = {
  backgroundColor: 'var(--accent)', color: 'var(--bg-primary)', border: 'none',
  borderRadius: '0.5rem', padding: '0.875rem 2.5rem', fontSize: '1rem',
  fontWeight: 700, cursor: 'pointer', transition: 'opacity 0.15s',
}
const BTN_GHOST: React.CSSProperties = {
  backgroundColor: 'transparent', color: 'var(--text-secondary)',
  border: '1px solid var(--border-color)', borderRadius: '0.5rem',
  padding: '0.75rem 1.5rem', fontSize: '0.875rem', fontWeight: 600, cursor: 'pointer',
}

export default function FPSBenchmark() {
  const [gameState, setGameState]     = useState<GameState>('idle')
  const [duration, setDuration]       = useState<Duration>(10)
  const [stats, setStats]             = useState<BenchStats>(DEFAULT_STATS)
  const [pulseKey, setPulseKey]       = useState(0)
  const [interrupted, setInterrupted] = useState(false)
  const [history, setHistory]         = useState<RunRecord[]>([])
  const [copied, setCopied]           = useState(false)

  const rafIdRef          = useRef<number | null>(null)
  const frameCountRef     = useRef(0)
  const intervalFramesRef = useRef(0)
  const startTimeRef      = useRef(0)
  const lastUpdateRef     = useRef(0)
  const lastFrameTsRef    = useRef(0)
  const readingsRef       = useRef<number[]>([])
  const frameTimesRef     = useRef<number[]>([])
  const minRef            = useRef(Infinity)
  const maxRef            = useRef(0)
  const runIdRef          = useRef(0)
  const durationRef       = useRef<Duration>(10)

  const cancelLoop = useCallback(() => {
    if (rafIdRef.current !== null) { cancelAnimationFrame(rafIdRef.current); rafIdRef.current = null }
  }, [])

  useEffect(() => () => cancelLoop(), [cancelLoop])

  useEffect(() => {
    if (gameState !== 'running') return
    const onVisibility = () => {
      if (document.hidden) {
        cancelLoop(); setStats(DEFAULT_STATS); setInterrupted(true); setGameState('idle')
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [gameState, cancelLoop])

  const startTest = useCallback(() => {
    cancelLoop()
    setInterrupted(false)
    setCopied(false)
    frameCountRef.current     = 0
    intervalFramesRef.current = 0
    readingsRef.current       = []
    frameTimesRef.current     = []
    minRef.current            = Infinity
    maxRef.current            = 0
    durationRef.current       = duration

    const now = performance.now()
    startTimeRef.current   = now
    lastUpdateRef.current  = now
    lastFrameTsRef.current = now

    setStats({ ...DEFAULT_STATS, duration, timeLeft: duration })
    setGameState('running')

    const totalMs = duration * 1000

    const loop = (ts: number) => {
      frameCountRef.current++
      intervalFramesRef.current++

      const dt = ts - lastFrameTsRef.current
      lastFrameTsRef.current = ts
      if (dt > 0 && dt < MAX_FRAME_GAP_MS) frameTimesRef.current.push(dt)

      const elapsed         = ts - startTimeRef.current
      const intervalElapsed = ts - lastUpdateRef.current

      if (elapsed >= totalMs) {
        const readings = readingsRef.current
        const frameTimes = frameTimesRef.current
        const avg = readings.length > 0
          ? readings.reduce((a, b) => a + b, 0) / readings.length
          : frameCountRef.current / (elapsed / 1000)
        const safeAvg = Math.round(avg)
        const min = minRef.current === Infinity ? safeAvg : Math.round(minRef.current)
        const max = maxRef.current > 0 ? Math.round(maxRef.current) : safeAvg
        const onePercentLow = lowFps(frameTimes, 0.01)

        const finalStats: BenchStats = {
          current: safeAvg, average: safeAvg, min, max,
          onePercentLow,
          worstFrame:  worstFrameFps(frameTimes),
          frameTime:   meanFrameTime(frameTimes),
          p95:         percentileFrameTime(frameTimes, 0.95),
          p99:         percentileFrameTime(frameTimes, 0.99),
          dropped:     droppedFrames(frameTimes),
          jitter:      calcJitter(frameTimes),
          stability:   calcStability(readings),
          score:       calcScore(safeAvg, onePercentLow),
          totalFrames: frameCountRef.current,
          duration:    durationRef.current,
          timeLeft:    0,
        }
        setStats(finalStats)
        setHistory(prev => [{
          id: ++runIdRef.current,
          average: finalStats.average,
          onePercentLow: finalStats.onePercentLow,
          dropped: finalStats.dropped,
          score: finalStats.score,
          duration: finalStats.duration,
        }, ...prev].slice(0, 6))
        setGameState('finished')
        return
      }

      if (intervalElapsed >= UPDATE_INTERVAL_MS) {
        const fps = Math.round((intervalFramesRef.current / intervalElapsed) * 1000)
        intervalFramesRef.current = 0
        lastUpdateRef.current     = ts

        if (fps > 0 && intervalElapsed <= MAX_VALID_INTERVAL_MS) {
          readingsRef.current.push(fps)
          if (fps < minRef.current) minRef.current = fps
          if (fps > maxRef.current) maxRef.current = fps
        }

        const readings = readingsRef.current
        const frameTimes = frameTimesRef.current
        const avg = readings.length > 0 ? readings.reduce((a, b) => a + b, 0) / readings.length : 0
        const roundedAvg = Math.round(avg)
        const onePercentLow = lowFps(frameTimes, 0.01)

        setStats({
          current:       fps,
          average:       roundedAvg,
          min:           minRef.current === Infinity ? fps : Math.round(minRef.current),
          max:           Math.round(maxRef.current),
          onePercentLow,
          worstFrame:    worstFrameFps(frameTimes),
          frameTime:     fps > 0 ? Math.round((1000 / fps) * 10) / 10 : 0,
          p95:           percentileFrameTime(frameTimes, 0.95),
          p99:           percentileFrameTime(frameTimes, 0.99),
          dropped:       droppedFrames(frameTimes),
          jitter:        calcJitter(frameTimes),
          stability:     calcStability(readings),
          score:         calcScore(roundedAvg, onePercentLow),
          totalFrames:   frameCountRef.current,
          duration:      durationRef.current,
          timeLeft:      Math.max(0, Math.ceil((totalMs - elapsed) / 1000)),
        })
        setPulseKey(k => k + 1)
      }

      rafIdRef.current = requestAnimationFrame(loop)
    }

    rafIdRef.current = requestAnimationFrame(loop)
  }, [cancelLoop, duration])

  const reset = useCallback(() => {
    cancelLoop(); setStats(DEFAULT_STATS); setGameState('idle')
  }, [cancelLoop])

  const copyResult = useCallback(() => {
    const s = stats
    const text =
      `FPS Benchmark (fpstest.pro) — ${s.duration}s run\n` +
      `Average FPS: ${s.average}\n` +
      `1% low: ${s.onePercentLow} | Worst frame: ${s.worstFrame}\n` +
      `Frame time avg: ${s.frameTime}ms | p95: ${s.p95}ms | p99: ${s.p99}ms\n` +
      `Dropped frames: ${s.dropped} | Jitter: ${s.jitter}ms | Stability: ${s.stability}%\n` +
      `Score: ${s.score}/100`
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(
        () => { setCopied(true); setTimeout(() => setCopied(false), 2000) },
        () => setCopied(false),
      )
    }
  }, [stats])

  const rating = getRating(stats.average)

  const runningCards = [
    { label: 'Avg FPS',    value: stats.average > 0       ? String(stats.average)       : '--' },
    { label: '1% Low',     value: stats.onePercentLow > 0 ? String(stats.onePercentLow) : '--' },
    { label: 'Frame Time', value: stats.frameTime > 0     ? `${stats.frameTime}ms`      : '--' },
    { label: 'Dropped',    value: String(stats.dropped) },
    { label: 'Stability',  value: `${stats.stability}%` },
    { label: 'Time Left',  value: `${stats.timeLeft}s` },
  ]

  const finishedCards = [
    { label: '1% Low FPS',    value: String(stats.onePercentLow) },
    { label: 'Worst Frame',   value: String(stats.worstFrame) },
    { label: 'Dropped Frames',value: String(stats.dropped) },
    { label: 'Frame Time',    value: `${stats.frameTime}ms` },
    { label: 'p95 Frame Time',value: `${stats.p95}ms` },
    { label: 'p99 Frame Time',value: `${stats.p99}ms` },
    { label: 'Jitter',        value: `${stats.jitter}ms` },
    { label: 'Stability',     value: `${stats.stability}%` },
    { label: 'Min / Max FPS', value: `${stats.min} / ${stats.max}` },
    { label: 'Total Frames',  value: String(stats.totalFrames) },
  ]

  return (
    <div style={{
      backgroundColor: 'var(--bg-card)', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', padding: '3rem 1rem', minHeight: '55vh',
    }}>
      <style>{`
        @keyframes fps-pop { 0% { opacity: 1; transform: scale(1); } 40% { opacity: 0.75; transform: scale(1.05); } 100% { opacity: 1; transform: scale(1); } }
        .fps-pop { animation: fps-pop 0.25s ease-out; }
      `}</style>

      {/* IDLE */}
      {gameState === 'idle' && (
        <div style={{ textAlign: 'center', maxWidth: '520px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem', color: 'var(--accent)' }}>
            <Target size={48} strokeWidth={1.5} />
          </div>
          <p style={{ color: 'var(--text-primary)', fontSize: '1.5rem', fontWeight: 700, margin: '0 0 0.75rem' }}>
            FPS Benchmark
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', lineHeight: 1.65, marginBottom: '1.5rem' }}>
            A longer, deeper run than a quick FPS check. Reports average FPS, 1% low, worst frame,
            dropped frames, p95 and p99 frame times, jitter, and a stability score. Results are
            capped by your display&apos;s refresh rate and reflect browser rendering, not in-game FPS.
          </p>

          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '1.75rem' }}>
            {([10, 30] as Duration[]).map(d => (
              <button
                key={d}
                onClick={() => setDuration(d)}
                style={{
                  ...BTN_GHOST,
                  borderColor: duration === d ? 'var(--accent)' : 'var(--border-color)',
                  color: duration === d ? 'var(--accent)' : 'var(--text-secondary)',
                }}
              >
                {d} second test
              </button>
            ))}
          </div>

          {interrupted && (
            <p style={{ color: '#ffaa00', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              The last test was cancelled because this tab lost focus. Keep the tab visible for the
              full run and try again.
            </p>
          )}
          <button
            onClick={startTest}
            style={BTN_STYLE}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            Start {duration}s Benchmark
          </button>

          {history.length > 0 && (
            <div style={{ marginTop: '2rem' }}><RunHistory history={history} /></div>
          )}
        </div>
      )}

      {/* RUNNING */}
      {gameState === 'running' && (
        <div style={{ width: '100%', maxWidth: '1100px' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.5rem' }}>
              Current FPS
            </p>
            <div key={pulseKey} className="fps-pop" style={{ color: 'var(--accent)', fontSize: 'clamp(5rem, 18vw, 8.5rem)', fontWeight: 800, lineHeight: 1, fontFamily: 'var(--font-space-grotesk, monospace)', letterSpacing: '-0.04em' }}>
              {stats.current > 0 ? stats.current : '--'}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.625rem' }}>
            {runningCards.map(({ label, value }) => (
              <div key={label} style={CARD_STYLE}>
                <p style={LABEL_STYLE}>{label}</p>
                <p style={VALUE_STYLE}>{value}</p>
              </div>
            ))}
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textAlign: 'center', marginTop: '1.5rem' }}>
            Keep this tab active for accurate results
          </p>
        </div>
      )}

      {/* FINISHED */}
      {gameState === 'finished' && (
        <div style={{ width: '100%', maxWidth: '1100px' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.5rem' }}>
              Average FPS over {stats.duration}s
            </p>
            <div style={{ color: 'var(--accent)', fontSize: 'clamp(4.5rem, 16vw, 8rem)', fontWeight: 800, lineHeight: 1, fontFamily: 'var(--font-space-grotesk, monospace)', letterSpacing: '-0.04em', marginBottom: '1rem' }}>
              {stats.average}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center', alignItems: 'center' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1.25rem', borderRadius: '999px', backgroundColor: rating.bg, border: `1px solid ${rating.color}40` }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: rating.color, flexShrink: 0 }} />
                <span style={{ color: rating.color, fontSize: '0.875rem', fontWeight: 600 }}>{rating.label}</span>
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.5rem 1rem', borderRadius: '999px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Score</span>
                <span style={{ color: 'var(--accent)', fontSize: '0.9375rem', fontWeight: 700 }}>{stats.score}/100</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.625rem', marginBottom: '1.5rem' }}>
            {finishedCards.map(({ label, value }) => (
              <div key={label} style={CARD_STYLE}>
                <p style={LABEL_STYLE}>{label}</p>
                <p style={VALUE_STYLE}>{value}</p>
              </div>
            ))}
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.8125rem', lineHeight: 1.65, textAlign: 'center', maxWidth: '560px', margin: '0 auto 1.5rem' }}>
            Your browser rendered an average of {stats.average} FPS over this {stats.duration}-second
            benchmark. Dropped frames counts refresh intervals that ran long enough to miss a frame;
            p95 and p99 are the frame times your slowest 5% and 1% of frames hit. This measures
            browser rendering, not in-game FPS, and cannot exceed your display&apos;s refresh rate.
          </p>

          {history.length > 0 && <div style={{ marginBottom: '1.5rem' }}><RunHistory history={history} /></div>}

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={startTest} style={BTN_STYLE} onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')} onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
              Test Again
            </button>
            <button onClick={copyResult} style={BTN_GHOST}>
              {copied ? 'Copied ✓' : 'Copy result'}
            </button>
            <button onClick={reset} style={BTN_GHOST}>Reset</button>
          </div>
        </div>
      )}
    </div>
  )
}

function RunHistory({ history }: { history: RunRecord[] }) {
  const TH: React.CSSProperties = { color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.6875rem', textTransform: 'uppercase', letterSpacing: '0.06em', padding: '0.375rem 0.625rem', textAlign: 'left' }
  const TD: React.CSSProperties = { color: 'var(--text-secondary)', fontSize: '0.8125rem', padding: '0.375rem 0.625rem', borderTop: '1px solid var(--border-color)' }
  return (
    <div style={{ textAlign: 'left', maxWidth: '520px', marginLeft: 'auto', marginRight: 'auto' }}>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.6875rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem', textAlign: 'center' }}>
        This session&apos;s runs
      </p>
      <div style={{ overflowX: 'auto', border: '1px solid var(--border-color)', borderRadius: '0.5rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '360px' }}>
          <thead>
            <tr>
              <th style={TH}>Run</th>
              <th style={TH}>Avg</th>
              <th style={TH}>1% Low</th>
              <th style={TH}>Dropped</th>
              <th style={TH}>Score</th>
            </tr>
          </thead>
          <tbody>
            {history.map((r, i) => (
              <tr key={r.id}>
                <td style={TD}>{history.length - i} ({r.duration}s)</td>
                <td style={{ ...TD, color: 'var(--accent)', fontWeight: 700 }}>{r.average}</td>
                <td style={TD}>{r.onePercentLow}</td>
                <td style={TD}>{r.dropped}</td>
                <td style={TD}>{r.score}/100</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.6875rem', marginTop: '0.5rem', textAlign: 'center' }}>
        {history.length === 1
          ? 'Kept in memory for this session only. Run the benchmark again to compare runs side by side.'
          : 'Kept in memory for this session only. Nothing is saved or uploaded.'}
      </p>
    </div>
  )
}
