import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import FrameComparison from '@/components/tools/FrameComparison'
import RelatedTools from '@/components/ui/RelatedTools'
import QuickAnswer from '@/components/ui/QuickAnswer'
import ToolStage from '@/components/ui/ToolStage'
import { buildWebApplicationSchema, buildHowToSchema } from '@/lib/schema'

const HOW_TO_STEPS = [
  'Select a frame rate for the left panel (try 60 FPS)',
  'Select a frame rate for the right panel (try 144 FPS)',
  'Watch both panels and notice the difference in motion smoothness',
  'Try 30 vs 60 to see a dramatic difference',
  'Try 144 vs 240 to see a subtle difference',
]

const HOWTO_SCHEMA = buildHowToSchema(
  'How to Compare Frame Rates',
  HOW_TO_STEPS.map(s => ({ name: s, text: s })),
)

const META_TITLE = 'FPS Comparison: 60 vs 120 vs 144 FPS Side by Side'
const META_DESC =
  'Compare any two frame rates side by side. See exactly how 60 FPS, 120 FPS, and 144 FPS look different in real time. Free online frame rate comparison tool.'
const CANONICAL = 'https://fpstest.pro/tools/frame-comparison'

export const metadata: Metadata = {
  title: META_TITLE,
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
  name: 'FPS Comparison Tool',
  url: CANONICAL,
  description: META_DESC,
})

const FAQ_ITEMS = [
  {
    question: 'What is the difference between 60 and 144 FPS?',
    answer:
      'At 144 FPS your screen updates 2.4 times more often than at 60 FPS. This means smoother motion, less blur, and lower input lag. The frame time drops from 16.7ms to 6.9ms.',
  },
  {
    question: 'Is 120 FPS better than 60 FPS?',
    answer:
      'Yes, as long as your monitor can display it. At 120 FPS each frame is shown for 8.3ms instead of 16.7ms, which reduces motion blur and makes fast movement look cleaner. You need at least a 120Hz display to see the benefit; on a 60Hz screen both render identically.',
  },
  {
    question: 'Can my monitor show 144 FPS?',
    answer:
      'Only if your monitor has a 144Hz refresh rate. A 60Hz monitor can only display 60 frames per second regardless of how many your GPU produces. Use our refresh rate test to check your screen.',
  },
  {
    question: 'How do I do a 60 FPS vs 144 FPS test?',
    answer:
      'Set the left panel to 60 FPS and the right panel to 144 FPS, then watch both move at once. If both panels look identical, your monitor is likely capped at 60Hz, so the 144 FPS panel cannot display its extra frames.',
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
    { '@type': 'ListItem', position: 3, name: 'FPS Comparison Tool', item: 'https://fpstest.pro/tools/frame-comparison' },
  ],
}

const COMPARISONS = [
  { comparison: '30 vs 60 FPS',   difference: 'Very obvious',       who: 'Everyone' },
  { comparison: '60 vs 120 FPS',  difference: 'Clearly visible',    who: 'Most people' },
  { comparison: '120 vs 144 FPS', difference: 'Subtle',             who: 'Gamers' },
  { comparison: '144 vs 240 FPS', difference: 'Very subtle',        who: 'Pro players' },
  { comparison: '240 vs 360 FPS', difference: 'Nearly invisible',   who: 'Almost no one' },
]

const RATE_CHANGES = [
  { fps: '30 FPS',  frameTime: '33.3ms', see: 'Visible choppiness in fast motion', bestFor: 'Slow or console games' },
  { fps: '60 FPS',  frameTime: '16.7ms', see: 'Smooth for most games',             bestFor: 'Standard gaming' },
  { fps: '120 FPS', frameTime: '8.3ms',  see: 'Noticeably sharper motion',          bestFor: 'Fast-paced smooth gaming' },
  { fps: '144 FPS', frameTime: '6.9ms',  see: 'Very fluid with low blur',           bestFor: 'Competitive gaming' },
]

const WRAP: CSSProperties  = { maxWidth: '860px', margin: '0 auto', padding: '0 1.25rem' }
const H2:   CSSProperties  = { color: 'var(--text-primary)', fontSize: 'clamp(1.25rem, 3vw, 1.625rem)', fontWeight: 700, letterSpacing: '-0.02em', margin: '0 0 1rem' }
const H3:   CSSProperties  = { color: 'var(--accent)', fontSize: '1.0625rem', fontWeight: 600, margin: '0 0 0.75rem' }
const BODY: CSSProperties  = { color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '0.9375rem', margin: 0 }
const SEC:  CSSProperties  = { padding: '2.5rem 0', borderBottom: '1px solid var(--border-color)' }
const TH:   CSSProperties  = { color: 'var(--accent)', fontWeight: 600, padding: '0.75rem 1rem', textAlign: 'left', borderBottom: '1px solid var(--border-color)', whiteSpace: 'nowrap' as const, backgroundColor: 'var(--bg-card)' }
const TD:   CSSProperties  = { color: 'var(--text-secondary)', padding: '0.625rem 1rem', borderBottom: '1px solid var(--border-color)', fontSize: '0.9rem' }
const TD_A: CSSProperties  = { ...TD, color: 'var(--text-primary)', fontWeight: 600 }

const STEP_NUM: CSSProperties = {
  width: '1.75rem', height: '1.75rem', borderRadius: '50%', flexShrink: 0,
  backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--accent)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 700,
}

export default function FrameComparisonPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEB_APP_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HOWTO_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />

      <div style={{ backgroundColor: 'var(--bg-primary)' }}>

        {/* Hero + tool */}
        <section style={{ borderBottom: '1px solid var(--border-color)', padding: '1.5rem 0 2rem' }}>
          <div style={{ ...WRAP, marginBottom: '1.25rem' }}>
            <h1 style={{ color: 'var(--text-primary)', fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.2, margin: '0 0 0.5rem' }}>
              Frame Rate Comparison
            </h1>
            <p style={{ ...BODY, fontSize: '1rem', margin: 0 }}>
              Compare any two frame rates side by side and watch the motion difference in real time.
            </p>
          </div>
          <ToolStage fullscreen>
            <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '0.75rem', overflow: 'hidden' }}>
              <FrameComparison />
            </div>
          </ToolStage>
          <div style={{ ...WRAP, marginTop: '1.5rem' }}>
            <QuickAnswer>
              This frame rate comparison shows two FPS settings side by side at once, so you can see the difference in motion directly. Tap a preset like 60 vs 144 or pick a rate for each panel, then watch them move together and copy a shareable link to the exact matchup. If both look identical, your monitor is capped at the lower refresh rate.
            </QuickAnswer>
          </div>
        </section>

        {/* What is frame rate comparison */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>What Is a Frame Rate Comparison?</h2>
            <p style={BODY}>
              Frame rate comparison lets you view two different FPS settings side by side at the same time. You pick a frame rate for the left panel and a different one for the right panel, then watch how the motion differs. Both balls travel at the same speed; the only difference is how often each panel updates, which is exactly what frame rate changes in a real game. One honest limitation: this is a simulation on your single screen, so panels set above your monitor&apos;s refresh rate are capped at what your display can physically show. The tool detects your refresh rate and warns you when a panel is capped.
            </p>
          </div>
        </section>

        {/* How to use */}
        <section style={{ ...SEC, backgroundColor: 'var(--bg-secondary)' }}>
          <div style={WRAP}>
            <h2 style={H2}>How to Compare Frame Rates</h2>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.875rem', maxWidth: '640px' }}>
              {HOW_TO_STEPS.map((step, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.875rem' }}>
                  <div style={STEP_NUM}>{i + 1}</div>
                  <p style={{ ...BODY, marginTop: '0.25rem' }}>{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Chart */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>Frame Rate Comparison Chart</h2>
            <div style={{ overflowX: 'auto', marginBottom: '2rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '400px' }}>
                <thead>
                  <tr>{['Comparison', 'Difference', 'Who Notices It'].map(h => <th key={h} style={TH}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {COMPARISONS.map((row, i) => (
                    <tr key={row.comparison} style={{ backgroundColor: i % 2 === 0 ? 'var(--bg-primary)' : 'var(--bg-card)' }}>
                      <td style={TD_A}>{row.comparison}</td>
                      <td style={TD}>{row.difference}</td>
                      <td style={TD}>{row.who}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 style={H3}>Which FPS Is Right for You?</h3>
            <p style={{ ...BODY, maxWidth: '720px' }}>
              For casual gaming and browsing 60 FPS is perfectly fine. Competitive FPS players benefit most from 144 FPS and above. The returns diminish past 240 FPS for most people. Match your target FPS to your monitor refresh rate for best results. Not sure what your screen can show? Run the <Link href="/tools/hz-detector" style={{ color: 'var(--accent)' }}>refresh rate test</Link>, or see all four rates at once on the <Link href="/tools/ufo-test" style={{ color: 'var(--accent)' }}>UFO FPS test</Link>.
            </p>
          </div>
        </section>

        {/* What changes at each frame rate */}
        <section style={{ ...SEC, backgroundColor: 'var(--bg-secondary)' }}>
          <div style={WRAP}>
            <h2 style={H2}>What Changes at Each Frame Rate</h2>
            <p style={{ ...BODY, marginBottom: '1.5rem' }}>
              Every jump in frame rate does the same two things: it shortens how long each frame stays on screen, and it narrows the gap between what happens in the game and what you see. The table below breaks down the four most common targets, 30 vs 60 vs 120 vs 144 FPS, and what actually changes as you climb. Frame time is simple math, one second divided by the frame rate, and it is the clearest way to understand why higher FPS feels more responsive.
            </p>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '460px' }}>
                <thead>
                  <tr>{['Frame Rate', 'Frame Time', 'What You See', 'Best For'].map(h => <th key={h} style={TH}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {RATE_CHANGES.map((row, i) => (
                    <tr key={row.fps} style={{ backgroundColor: i % 2 === 0 ? 'var(--bg-primary)' : 'var(--bg-card)' }}>
                      <td style={{ ...TD, color: 'var(--accent)', fontWeight: 700 }}>{row.fps}</td>
                      <td style={TD}>{row.frameTime}</td>
                      <td style={TD}>{row.see}</td>
                      <td style={TD}>{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 60 vs 144 */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>60 FPS vs 144 FPS: Is the Difference Worth It?</h2>
            <p style={{ ...BODY, maxWidth: '720px' }}>
              The most searched comparison is 60 FPS versus 144 FPS, and for good reason. It is the jump most gamers actually make when they upgrade a monitor. At 60 FPS each frame holds for 16.7 ms; at 144 that drops to 6.9 ms, so motion looks cleaner and your aim feels more connected. Set the left panel to 60 and the right to 144 above, then watch them move together. If both panels look identical, your screen is capped at 60Hz and cannot show the extra frames yet. To see all four rates moving at once instead of just two, open the <Link href="/tools/ufo-test" style={{ color: 'var(--accent)' }}>UFO test</Link>. To measure the real frame rate your browser is hitting right now, run the <Link href="/tools/fps-test" style={{ color: 'var(--accent)' }}>FPS test</Link>.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section style={{ ...SEC, backgroundColor: 'var(--bg-secondary)', borderBottom: 'none' }}>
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

        <RelatedTools toolIds={['fps-test', 'ufo-test', 'hz-detector']} />
      </div>
    </>
  )
}
