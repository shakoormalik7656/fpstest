import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import FPSBenchmark from '@/components/tools/FPSBenchmark'
import RelatedTools from '@/components/ui/RelatedTools'
import QuickAnswer from '@/components/ui/QuickAnswer'
import ToolStage from '@/components/ui/ToolStage'
import { buildWebApplicationSchema } from '@/lib/schema'

const META_TITLE = 'FPS Benchmark Test – 1% Low, Frame Time & Dropped Frames'
const META_DESC =
  'Free FPS benchmark. Run a 10 or 30 second test and measure average FPS, 1% low, dropped frames, p95 and p99 frame times, jitter and a stability score. No download.'
const CANONICAL = 'https://fpstest.pro/tools/fps-test'

export const metadata: Metadata = {
  title: { absolute: META_TITLE },
  description: META_DESC,
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: META_TITLE,
    description: META_DESC,
    url: CANONICAL,
    siteName: 'FPS Test',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'FPS Test - Free Online FPS Tester' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: META_TITLE,
    description: META_DESC,
    images: ['/og-image.png'],
  },
}

const WEB_APP_SCHEMA = buildWebApplicationSchema({
  name: 'FPS Benchmark Test',
  url: CANONICAL,
  description: META_DESC,
})

const FAQ_ITEMS = [
  {
    question: 'What is a good FPS test score?',
    answer:
      '60 FPS or above is good for general use. For competitive gaming aim for 144 FPS or higher. A good performance score is 80 or above out of 100, which means your average FPS is high and your 1% low stays close to it. If your score is below 30 FPS close background apps and retest.',
  },
  {
    question: 'What is 1% low FPS in this benchmark?',
    answer:
      'The 1% low is the average frame rate of your slowest 1% of frames. It measures the dips and micro-stutters you actually feel. We also report your single worst frame; even a 30 second browser run does not collect enough frames for a statistically valid 0.1% low, so we label that number honestly as the worst frame instead. If your 1% low is far below your average FPS, you have a frame pacing problem.',
  },
  {
    question: 'How does this FPS benchmark work?',
    answer:
      'Pick a 10 or 30 second run and click Start Benchmark. The test counts every frame your browser renders using requestAnimationFrame and shows live data including average, 1% low, frame time, dropped frames, and stability. The longer 30 second run collects more frames for steadier p95 and p99 numbers. Keep the tab visible for the whole run; the test cancels itself if the tab is hidden because browsers pause rendering in background tabs.',
  },
  {
    question: 'What are dropped frames and p95 / p99 frame times?',
    answer:
      'Dropped frames counts refresh intervals that ran long enough to miss one or more frames; on a healthy run this stays at 0. p95 and p99 frame times are the millisecond frame times your slowest 5% and 1% of frames reach. They are the benchmark view of stutter: the closer p95 and p99 stay to your average frame time, the smoother the run. You can copy your full result to share or compare it.',
  },
  {
    question: 'Why is my FPS test score low?',
    answer:
      'Common causes are too many open browser tabs, background apps using CPU or GPU, outdated graphics drivers, or a laptop in power-saving mode. Close other apps and retest.',
  },
  {
    question: 'What is a good frame time result?',
    answer:
      'Frame time is how long each frame takes to render in milliseconds. At 60 FPS the average frame time is 16.7ms and at 144 FPS it is 6.9ms. Lower average frame time means a higher frame rate; for smoothness, what matters most is that frame times stay consistent, which is what our jitter and stability metrics track.',
  },
  {
    question: 'Is this the same as testing FPS in games?',
    answer:
      "No. This tests browser rendering performance using requestAnimationFrame. In-game FPS uses your GPU through DirectX or Vulkan. The results will differ but browser FPS reflects your system's general rendering capability.",
  },
]

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map(item => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://fpstest.pro' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://fpstest.pro/tools' },
    { '@type': 'ListItem', position: 3, name: 'FPS Benchmark Test', item: 'https://fpstest.pro/tools/fps-test' },
  ],
}

const STAT_TABLE = [
  { stat: 'Average FPS',    measures: 'Mean frame rate across the full run',                          good: '60+' },
  { stat: '1% Low FPS',     measures: 'Average of your slowest 1% of frames',                         good: 'Close to average' },
  { stat: 'Worst Frame',    measures: 'Instantaneous FPS of your single slowest frame',               good: 'Above 30' },
  { stat: 'Dropped Frames', measures: 'Refresh intervals long enough to miss a frame',                good: '0' },
  { stat: 'Frame Time',     measures: 'Measured average milliseconds per frame',                      good: 'Under 16.7ms' },
  { stat: 'p95 Frame Time', measures: 'Frame time your slowest 5% of frames reach',                   good: 'Near average' },
  { stat: 'p99 Frame Time', measures: 'Frame time your slowest 1% of frames reach',                   good: 'Near average' },
  { stat: 'Jitter',         measures: 'Frame-to-frame timing variation',                              good: 'Under 2ms' },
  { stat: 'Stability',      measures: 'How consistent FPS stays',                                     good: 'Above 90%' },
  { stat: 'Score',          measures: 'Combined frame rate and consistency rating',                   good: '80+/100' },
]

const RESULT_TABLE = [
  { fps: '110+ FPS',     rating: 'Excellent', meaning: 'Ultra smooth, great for competitive gaming' },
  { fps: '60-109 FPS',   rating: 'Good',      meaning: 'Smooth for most games and tasks' },
  { fps: '30-59 FPS',    rating: 'Average',   meaning: 'Playable but may stutter in fast games' },
  { fps: 'Under 30 FPS', rating: 'Low',       meaning: 'Close background apps and retest' },
]

const TIPS = [
  'Close all other browser tabs before testing',
  'Quit background apps like Discord, Spotify, Chrome extensions',
  'Make sure your GPU drivers are up to date',
  'Test in Chrome or Edge for best browser FPS performance',
  'Plug in your laptop if on battery (power saving limits FPS)',
  'Disable browser hardware acceleration and retest to compare',
]

const WRAP: CSSProperties = { maxWidth: '860px', margin: '0 auto', padding: '0 1.25rem' }
const H2:   CSSProperties = { color: 'var(--text-primary)', fontSize: 'clamp(1.25rem, 3vw, 1.625rem)', fontWeight: 700, letterSpacing: '-0.02em', margin: '0 0 1rem' }
const H3:   CSSProperties = { color: 'var(--accent)', fontSize: '1.0625rem', fontWeight: 600, margin: '0 0 0.75rem' }
const BODY: CSSProperties = { color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '0.9375rem', margin: 0 }
const SEC:  CSSProperties = { padding: '2.5rem 0', borderBottom: '1px solid var(--border-color)' }
const TH:   CSSProperties = { color: 'var(--accent)', fontWeight: 600, padding: '0.75rem 1rem', textAlign: 'left', borderBottom: '1px solid var(--border-color)', whiteSpace: 'nowrap' as const, backgroundColor: 'var(--bg-card)' }
const TD:   CSSProperties = { color: 'var(--text-secondary)', padding: '0.625rem 1rem', borderBottom: '1px solid var(--border-color)', fontSize: '0.9rem' }
const TD_A: CSSProperties = { ...TD, color: 'var(--text-primary)', fontWeight: 600 }

export default function FPSTestPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEB_APP_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />

      <div style={{ backgroundColor: 'var(--bg-primary)' }}>

        {/* Hero + tool */}
        <section style={{ borderBottom: '1px solid var(--border-color)', padding: '1.5rem 0 2rem' }}>
          <div style={{ ...WRAP, marginBottom: '1.25rem' }}>
            <h1 style={{ color: 'var(--text-primary)', fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.2, margin: '0 0 0.5rem' }}>
              FPS Benchmark Test
            </h1>
            <p style={{ ...BODY, fontSize: '1rem', margin: 0 }}>
              A deep 10 or 30 second benchmark: average FPS, 1% low, dropped frames, p95 and p99 frame times, jitter and a stability score. Want a quick look instead? Run the <Link href="/" style={{ color: 'var(--accent)' }}>quick FPS check</Link> on the homepage.
            </p>
          </div>
          <ToolStage fullscreen>
            <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '0.75rem', overflow: 'hidden' }}>
              <FPSBenchmark />
            </div>
          </ToolStage>
          <div style={{ ...WRAP, marginTop: '1.5rem' }}>
            <QuickAnswer>
              An FPS benchmark measures how many frames per second your browser renders over a sustained run, using requestAnimationFrame. This test runs for 10 or 30 seconds and reports your average FPS, 1% low, dropped frames, p95 and p99 frame times, and a stability score. Your result is capped at your monitor&apos;s refresh rate, so 60Hz reads near 60.
            </QuickAnswer>
          </div>
        </section>

        {/* How it works */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>How the FPS Benchmark Works</h2>
            <p style={BODY}>
              This tool uses your browser&apos;s requestAnimationFrame API to count how many frames your system renders per second. Unlike software FPS counters that hook into game processes, this benchmark measures your browser&apos;s actual rendering performance. Choose a 10 or 30 second run and it tracks every frame to give you average FPS, 1% low, worst frame, dropped frames, average, p95 and p99 frame times, jitter, and a stability percentage. The 30 second run gathers more frames, which steadies the percentile numbers. Because browsers synchronize rendering to your screen, your result is capped at your display&apos;s refresh rate: a healthy 60Hz system tops out at 60 FPS, a 144Hz system at 144 FPS. The benchmark is designed to reveal stutter, drops, and instability, not to push your GPU to its limit.
            </p>
          </div>
        </section>

        {/* Stat table */}
        <section style={{ ...SEC, backgroundColor: 'var(--bg-secondary)' }}>
          <div style={WRAP}>
            <h2 style={H2}>What Each FPS Stat Means</h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '420px' }}>
                <thead>
                  <tr>{['Stat', 'What It Measures', 'Good Value'].map(h => <th key={h} style={TH}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {STAT_TABLE.map((row, i) => (
                    <tr key={row.stat} style={{ backgroundColor: i % 2 === 0 ? 'var(--bg-primary)' : 'var(--bg-card)' }}>
                      <td style={TD_A}>{row.stat}</td>
                      <td style={TD}>{row.measures}</td>
                      <td style={{ ...TD, color: 'var(--accent)', fontWeight: 600 }}>{row.good}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 1% low explainer */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>What Is 1% Low FPS (and Why It Matters More Than Average)</h2>
            <p style={BODY}>
              Average FPS hides your worst moments. You can average 120 FPS and still feel constant stutter if the frame rate keeps dropping. That is what the 1% low measures: the average frame rate of your slowest 1% of frames. These are the dips, hitches, and micro-stutters your eyes actually notice in fast games. Alongside it we show your single worst frame. Dedicated benchmark suites also report a 0.1% low, but that statistic needs far more frames than a 10 second browser test collects, so we report the worst frame under its honest name instead of an inflated percentile.
            </p>
            <h3 style={{ ...H3, marginTop: '1.5rem' }}>How to read it</h3>
            <p style={{ ...BODY, marginTop: '0.5rem' }}>
              The closer your 1% low is to your average FPS, the smoother your experience. If your average is 120 but your 1% low is 45, you have a frame pacing problem that no amount of raw FPS will fix. Pro and competitive players watch 1% low more closely than average because it predicts how a game feels in a firefight. Our benchmark also reports jitter, the frame-to-frame timing variation in milliseconds, so you can spot inconsistent frame pacing at a glance.
            </p>
          </div>
        </section>

        {/* Results table + tips */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>FPS Test Results — What&apos;s Your Score?</h2>
            <div style={{ overflowX: 'auto', marginBottom: '2rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '400px' }}>
                <thead>
                  <tr>{['FPS Result', 'Rating', 'What It Means'].map(h => <th key={h} style={TH}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {RESULT_TABLE.map((row, i) => (
                    <tr key={row.fps} style={{ backgroundColor: i % 2 === 0 ? 'var(--bg-primary)' : 'var(--bg-card)' }}>
                      <td style={{ ...TD, color: 'var(--accent)', fontWeight: 700 }}>{row.fps}</td>
                      <td style={{ ...TD, color: 'var(--text-primary)', fontWeight: 600 }}>{row.rating}</td>
                      <td style={TD}>{row.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 style={H3}>How to Get a Higher FPS Score</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '680px' }}>
              {TIPS.map(tip => (
                <li key={tip} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem', color: 'var(--text-secondary)', fontSize: '0.9375rem', lineHeight: 1.6 }}>
                  <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '0.15em' }}>▸</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Browser vs in-game */}
        <section style={{ ...SEC, backgroundColor: 'var(--bg-secondary)' }}>
          <div style={WRAP}>
            <h2 style={H2}>FPS Test vs In-Game FPS</h2>
            <p style={BODY}>
              Your browser FPS test result and your in-game FPS are different measurements. Games use your GPU directly through DirectX or Vulkan APIs which are much more efficient than a browser&apos;s rendering pipeline. A browser FPS test showing 120 FPS does not mean your games run at 120 FPS. However if your browser struggles to hit 60 FPS on this simple canvas test, your system likely has performance issues that affect gaming too.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section style={{ padding: '2.5rem 0', borderBottom: 'none' }}>
          <div style={WRAP}>
            <h2 style={{ ...H2, marginBottom: '1.5rem' }}>Frequently Asked Questions</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '720px' }}>
              {FAQ_ITEMS.map(item => (
                <div key={item.question} style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '0.625rem', padding: '1.125rem 1.25rem' }}>
                  <h3 style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9375rem', margin: '0 0 0.5rem' }}>{item.question}</h3>
                  <p style={{ ...BODY, fontSize: '0.875rem' }}>{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <RelatedTools toolIds={['ufo-test', 'hz-detector', 'fps-reaction-test']} />
      </div>
    </>
  )
}
