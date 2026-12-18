import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import HzDetector from '@/components/tools/HzDetector'
import RelatedTools from '@/components/ui/RelatedTools'
import QuickAnswer from '@/components/ui/QuickAnswer'
import ToolStage from '@/components/ui/ToolStage'
import { buildWebApplicationSchema, buildHowToSchema } from '@/lib/schema'

const HOW_TO_STEPS = [
  'Click Start Refresh Rate Test',
  'Wait 5 seconds while the tool samples your screen refresh timing',
  'Read your median Hz (to two decimals), jitter, and standard-rate verdict',
  'Retest after changing a setting and compare the runs in your session history',
]

const HOWTO_SCHEMA = buildHowToSchema(
  'How to Use the Refresh Rate Test',
  HOW_TO_STEPS.map(s => ({ name: s, text: s })),
)

const META_TITLE = 'Refresh Rate Test – Check Your Monitor Hz Online'
const META_DESC =
  'Free refresh rate test. Measure your exact monitor Hz to two decimals, see timing jitter, and run a frame-skipping check. Works on phone, monitor and TV, no download.'
const CANONICAL = 'https://fpstest.pro/tools/hz-detector'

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
  name: 'Monitor Refresh Rate Test',
  url: CANONICAL,
  description: META_DESC,
})

const FAQ_ITEMS = [
  {
    question: 'How do I check my monitor refresh rate?',
    answer:
      'Use the Monitor Hz Detector on this page. It measures your actual screen refresh rate using requestAnimationFrame in your browser. You can also check in Windows by right-clicking the desktop, selecting Display Settings, then Advanced Display.',
  },
  {
    question: 'What is the difference between Hz and FPS?',
    answer:
      'Hz is your monitor\'s refresh rate (hardware limit). FPS is how many frames your GPU produces per second. If your GPU produces 200 FPS but your monitor is 60Hz, you only see 60 frames per second. They need to match for best performance.',
  },
  {
    question: 'Is 144Hz worth it over 60Hz?',
    answer:
      'For gaming yes, especially fast-paced games. The difference in smoothness and input lag is clearly noticeable. For office work and video watching, 60Hz is sufficient.',
  },
  {
    question: 'How accurate is this online Hz test?',
    answer:
      'It is usually accurate to within a fraction of a Hz on a healthy, unthrottled system. It samples your frame timing for 5 seconds and reports the median refresh rate to two decimals plus timing jitter, so you can judge consistency for yourself. It measures how fast your browser renders frames, which normally equals your refresh rate but can read lower if your laptop is on battery saver, the browser is throttling, or variable refresh rate is active. For the best reading, keep the tab active, close heavy apps, and plug in your laptop.',
  },
  {
    question: 'What is jitter in the refresh rate test?',
    answer:
      'Jitter is the standard deviation of the time between frames, in milliseconds. A steady display delivers frames at an even pace, so jitter stays low. High jitter means uneven frame pacing, which you feel as micro-stutter. If your median Hz looks right but jitter is high, suspect background apps, a heavy browser extension, or variable refresh rate.',
  },
  {
    question: 'How do I check for frame skipping?',
    answer:
      'Open the frame-skipping check below the test. It shows a block that advances one cell per rendered frame. Record it with your phone in slow motion (240fps or higher) and step through the video: if the block ever jumps two or more cells between displayed frames, your screen or browser is skipping frames. A browser cannot see the panel directly, so a slow-motion photo of the screen is the only reliable confirmation.',
  },
  {
    question: 'Why does the refresh rate test show 60Hz on my 144Hz monitor?',
    answer:
      'The most common reasons are Windows display settings still set to 60Hz, a slow cable (HDMI 1.4 caps high resolutions at 60Hz, use DisplayPort), a laptop on battery throttling the browser, or outdated GPU drivers. Fix those and run the test again.',
  },
  {
    question: 'Can I test my phone or laptop refresh rate?',
    answer:
      'Yes. This Hz test works on any device with a browser, including Android and iPhone. Many phones default to 60Hz to save battery even on 90Hz or 120Hz panels, so enable high refresh rate in display settings before testing.',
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
    { '@type': 'ListItem', position: 3, name: 'Monitor Hz Detector', item: 'https://fpstest.pro/tools/hz-detector' },
  ],
}

const HZ_TABLE = [
  { hz: '60Hz',  frameTime: '16.7ms', bestFor: 'Office work, casual use' },
  { hz: '75Hz',  frameTime: '13.3ms', bestFor: 'Budget gaming monitors' },
  { hz: '120Hz', frameTime: '8.3ms',  bestFor: 'Console gaming, mid-range' },
  { hz: '144Hz', frameTime: '6.9ms',  bestFor: 'PC gaming, esports' },
  { hz: '165Hz', frameTime: '6.1ms',  bestFor: 'High refresh gaming' },
  { hz: '240Hz', frameTime: '4.2ms',  bestFor: 'Competitive esports' },
  { hz: '360Hz', frameTime: '2.8ms',  bestFor: 'Pro tournament play' },
]

const WRAP: CSSProperties  = { maxWidth: '860px', margin: '0 auto', padding: '0 1.25rem' }
const H2:   CSSProperties  = { color: 'var(--text-primary)', fontSize: 'clamp(1.25rem, 3vw, 1.625rem)', fontWeight: 700, letterSpacing: '-0.02em', margin: '0 0 1rem' }
const H3:   CSSProperties  = { color: 'var(--accent)', fontSize: '1.0625rem', fontWeight: 600, margin: '0 0 0.75rem' }
const BODY: CSSProperties  = { color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '0.9375rem', margin: 0 }
const SEC:  CSSProperties  = { padding: '2.5rem 0', borderBottom: '1px solid var(--border-color)' }
const TH:   CSSProperties  = { color: 'var(--accent)', fontWeight: 600, padding: '0.75rem 1rem', textAlign: 'left', borderBottom: '1px solid var(--border-color)', whiteSpace: 'nowrap' as const, backgroundColor: 'var(--bg-card)' }
const TD:   CSSProperties  = { color: 'var(--text-secondary)', padding: '0.625rem 1rem', borderBottom: '1px solid var(--border-color)', fontSize: '0.9rem' }
const TD_A: CSSProperties  = { ...TD, color: 'var(--accent)', fontWeight: 700 }

const STEP_NUM: CSSProperties = {
  width: '1.75rem', height: '1.75rem', borderRadius: '50%', flexShrink: 0,
  backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--accent)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 700,
}

export default function HzDetectorPage() {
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
              Refresh Rate Test (Monitor Hz Test)
            </h1>
            <p style={{ ...BODY, fontSize: '1rem', margin: 0 }}>
              Measure your exact monitor Hz to two decimals, check timing jitter, and run a frame-skipping check. Works on any monitor, laptop, phone or TV. No software, no download.
            </p>
          </div>
          <ToolStage>
            <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '0.75rem', overflow: 'hidden' }}>
              <HzDetector />
            </div>
          </ToolStage>
          <div style={{ ...WRAP, marginTop: '1.5rem' }}>
            <QuickAnswer>
              How do I check my monitor refresh rate? This refresh rate test counts the frames your browser renders over a few seconds and matches them to a standard Hz value. It works on any monitor, laptop, or phone, with no download, and shows both the raw reading and the matched rate.
            </QuickAnswer>
          </div>
        </section>

        {/* What is Hz */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>What Is Monitor Hz?</h2>
            <p style={BODY}>
              Hz (hertz) is your monitor&apos;s refresh rate, meaning how many times per second your screen updates the image. A 60Hz monitor refreshes 60 times per second. A 144Hz monitor refreshes 144 times per second. Higher Hz means smoother motion, lower input lag, and a more responsive feel in games.
            </p>
          </div>
        </section>

        {/* How to use */}
        <section style={{ ...SEC, backgroundColor: 'var(--bg-secondary)' }}>
          <div style={WRAP}>
            <h2 style={H2}>How to Use the Refresh Rate Test</h2>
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

        {/* Hz comparison table */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>Monitor Hz Comparison</h2>
            <div style={{ overflowX: 'auto', marginBottom: '2rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '360px' }}>
                <thead>
                  <tr>{['Refresh Rate', 'Frame Time', 'Best For'].map(h => <th key={h} style={TH}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {HZ_TABLE.map((row, i) => (
                    <tr key={row.hz} style={{ backgroundColor: i % 2 === 0 ? 'var(--bg-primary)' : 'var(--bg-card)' }}>
                      <td style={TD_A}>{row.hz}</td>
                      <td style={{ ...TD, color: 'var(--text-primary)', fontWeight: 600 }}>{row.frameTime}</td>
                      <td style={TD}>{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 style={H3}>Why Is My Detected Hz Lower Than Expected?</h3>
            <p style={{ ...BODY, maxWidth: '720px' }}>
              If your monitor is rated at 144Hz but the test reads 60Hz, the number almost always means something upstream is capping the rate. Work through the fixes in the next section.
            </p>
          </div>
        </section>

        {/* Why does it show 60Hz — device-specific fixes */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>Why Does the Refresh Rate Test Show 60Hz?</h2>
            <p style={{ ...BODY, marginBottom: '1.5rem', maxWidth: '720px' }}>
              A 60Hz reading on a higher-rate screen is nearly always a setting or connection limit, not a fault in the test. Go through these in order and retest after each change. Use the session history to confirm the number moved.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '720px' }}>
              <p style={BODY}><strong style={{ color: 'var(--text-primary)' }}>Windows advanced display:</strong> Right click the desktop, open Display Settings, scroll to Advanced Display, and set the Refresh Rate to its highest option. Windows often leaves a new monitor at 60Hz.</p>
              <p style={BODY}><strong style={{ color: 'var(--text-primary)' }}>macOS:</strong> Open System Settings, go to Displays, hold Option and click Refresh Rate, then pick the highest rate your display supports.</p>
              <p style={BODY}><strong style={{ color: 'var(--text-primary)' }}>Android smooth display:</strong> In Settings, Display, turn on the highest Refresh Rate, Smoothness, or Smooth Display option. Battery saver and low-battery modes quietly drop it back to 60Hz.</p>
              <p style={BODY}><strong style={{ color: 'var(--text-primary)' }}>iPhone ProMotion and Safari:</strong> ProMotion models run up to 120Hz, but iOS can frame-cap web content, so Safari may read near 60 even on a 120Hz iPhone. Make sure Limit Frame Rate is off under Accessibility, Motion.</p>
              <p style={BODY}><strong style={{ color: 'var(--text-primary)' }}>HDMI port and cable:</strong> An older HDMI port or cheap cable can cap high resolutions at 60Hz. For 144Hz and above use DisplayPort 1.4 or HDMI 2.1, and plug into the graphics card, not the motherboard output.</p>
              <p style={BODY}><strong style={{ color: 'var(--text-primary)' }}>Browser window on the wrong monitor:</strong> In a mixed setup, the browser reports the refresh rate of whichever screen holds the window. Drag this tab fully onto your high-refresh monitor before testing.</p>
            </div>
            <p style={{ ...BODY, marginTop: '1.5rem', maxWidth: '720px' }}>
              Want to see the difference a higher rate makes, and check your panel for trailing? Open the <Link href="/tools/ufo-test#ghosting" style={{ color: 'var(--accent)' }}>UFO test ghosting check</Link>.
            </p>
          </div>
        </section>

        {/* How to check on any device */}
        <section style={{ ...SEC, backgroundColor: 'var(--bg-secondary)' }}>
          <div style={WRAP}>
            <h2 style={H2}>How to Check Your Refresh Rate on Any Device</h2>
            <p style={{ ...BODY, marginBottom: '1.5rem' }}>
              The fastest way is the refresh rate test above, which works everywhere. You can also confirm it in your system settings:
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '720px' }}>
              <p style={BODY}><strong style={{ color: 'var(--text-primary)' }}>Windows 11 / 10:</strong> Right click the desktop, open Display Settings, scroll to Advanced Display, and read the Refresh Rate. Set it to your monitor&apos;s maximum if it is lower.</p>
              <p style={BODY}><strong style={{ color: 'var(--text-primary)' }}>Mac:</strong> Open System Settings, go to Displays, hold Option and click Refresh Rate to see all supported rates.</p>
              <p style={BODY}><strong style={{ color: 'var(--text-primary)' }}>Android:</strong> Settings, Display, then Refresh Rate or Smoothness. Many phones default to 60Hz to save battery even on 90Hz and 120Hz panels.</p>
              <p style={BODY}><strong style={{ color: 'var(--text-primary)' }}>iPhone:</strong> ProMotion iPhones (Pro models) run up to 120Hz. There is no manual Hz toggle, but the refresh rate test above will read it live.</p>
            </div>
            <p style={{ ...BODY, marginTop: '1.5rem', maxWidth: '720px' }}>
              Want to see the difference your refresh rate makes? Try the <Link href="/tools/ufo-test" style={{ color: 'var(--accent)' }}>UFO motion test</Link> to watch 60, 120, and 144 FPS side by side.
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

        <RelatedTools toolIds={['fps-test', 'ufo-test', 'fps-reaction-test']} />
      </div>
    </>
  )
}
