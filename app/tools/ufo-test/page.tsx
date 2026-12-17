import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import UFOTest from '@/components/tools/UFOTest'
import RelatedTools from '@/components/ui/RelatedTools'
import QuickAnswer from '@/components/ui/QuickAnswer'
import ToolStage from '@/components/ui/ToolStage'
import { buildWebApplicationSchema, buildHowToSchema } from '@/lib/schema'

const HOW_TO_STEPS = [
  'Watch all four lanes at once (30, 60, 120 and 144 FPS)',
  'Notice the smoothness difference between 30 FPS and 144 FPS',
  'If 60 and 144 look identical to you, your monitor may be capped at 60Hz',
  'Use our Monitor Hz Detector to check your screen refresh rate',
]

const HOWTO_SCHEMA = buildHowToSchema(
  'How to Use the UFO Motion Test',
  HOW_TO_STEPS.map(s => ({ name: s, text: s })),
)

const META_TITLE = 'UFO Test – Alien FPS, 120Hz Refresh Rate & Ghosting Check'
const META_DESC =
  'Free UFO test: see your detected Hz instantly, compare 30 to 144 FPS lanes, and check ghosting and motion blur. Works on phone and monitor, no download.'
const CANONICAL = 'https://fpstest.pro/tools/ufo-test'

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
  name: 'UFO Test',
  url: CANONICAL,
  description: META_DESC,
})

const FAQ_ITEMS = [
  {
    question: 'Is the UFO test free?',
    answer:
      'Yes. The UFO test on this page is completely free, with no download and no signup. Open the page and it starts running in your browser right away.',
  },
  {
    question: 'What does the UFO test at 120Hz show?',
    answer:
      'The 120 FPS lane updates every 8.3 milliseconds, twice as often as the 60 FPS lane, so on a 120Hz or faster screen it looks clearly smoother with less motion blur. If the 60 and 120 lanes look identical, your monitor is capped at 60Hz and cannot show the extra frames.',
  },
  {
    question: 'Can the UFO test show multiple frame rates at once?',
    answer:
      'Yes. It runs four lanes side by side at 30, 60, 120, and 144 FPS so you can compare smoothness directly. Each lane is labeled with its frame rate, and they all move at the same on-screen speed so only the frame rate changes.',
  },
  {
    question: 'How does the UFO test detect my refresh rate?',
    answer:
      'It measures the time between animation frames in your browser and converts that into a refresh rate in Hz. Let it run for a few seconds for the most accurate reading, and make sure no other heavy tabs or apps are running.',
  },
  {
    question: 'What is ghosting on the UFO test?',
    answer:
      'Ghosting is a faint trail left behind the moving UFO because your monitor pixels cannot change color fast enough. A short, subtle trail is normal. A long dark smear means a slow panel, and a bright halo ahead of the UFO means your overdrive setting is too high.',
  },
  {
    question: 'Does the UFO test work on a phone or tablet?',
    answer:
      'Yes. It runs in any modern mobile browser with no app to install. Keep the screen bright and the phone charging, because battery savers quietly lower the refresh rate on a lot of phones and tablets.',
  },
  {
    question: 'Is the UFO test the same as the alien or ovni test?',
    answer:
      'Yes. Alien FPS test and ovni FPS test (ovni is the Spanish and Portuguese word for UFO) are just other names for the same motion test. They all show objects moving at different frame rates so you can compare smoothness.',
  },
  {
    question: 'Is this the same tool as TestUFO?',
    answer:
      'No. This is an independent UFO motion test and is not affiliated with TestUFO by Blur Busters. It is our own free tool that runs the same kind of moving-object test so you can check frame rates, your refresh rate, and ghosting.',
  },
  {
    question: 'Why does my UFO test show only 60 FPS on a 144Hz monitor?',
    answer:
      'The most common cause is Windows display settings being set to 60Hz. Right click your desktop, go to Display Settings, then Advanced Display, and set your refresh rate to 144Hz. Also check your cable, since older HDMI cables can cap the refresh rate.',
  },
  {
    question: 'What is the difference between the UFO test and a regular FPS counter?',
    answer:
      'A software FPS counter like MSI Afterburner shows what your GPU produces. The UFO test shows what your monitor actually displays and what your eyes perceive. You can have 300 FPS from your GPU but still only see 60 on a 60Hz monitor.',
  },
  {
    question: 'Why does my FPS drop when I move my mouse during the test?',
    answer:
      'High polling rate mice (1000Hz and above) can flood the CPU with interrupt requests and disrupt the browser rendering thread. Lower your mouse polling rate to 500Hz for the test, or run it without moving the mouse.',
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
    { '@type': 'ListItem', position: 3, name: 'UFO Test', item: 'https://fpstest.pro/tools/ufo-test' },
  ],
}

const TRACKS = [
  { track: '1', fps: '30 FPS',  frameTime: '33.3ms', bestFor: 'Minimum playable' },
  { track: '2', fps: '60 FPS',  frameTime: '16.7ms', bestFor: 'Standard gaming' },
  { track: '3', fps: '120 FPS', frameTime: '8.3ms',  bestFor: 'Smooth gaming' },
  { track: '4', fps: '144 FPS', frameTime: '6.9ms',  bestFor: 'Competitive gaming' },
]

// How to enable 120Hz output per device family. Generic steps only; no
// specific model names or invented capability claims.
const ENABLE_120: [string, string][] = [
  ['Android', 'Open Settings, then Display, and set Smooth display, Motion smoothness, or Refresh rate to its highest option. Many phones hide this behind battery saver or drop it on low battery, so charge up and turn power saving off first.'],
  ['iPhone (ProMotion models)', 'ProMotion screens run up to 120Hz on their own. In Settings, Accessibility, Motion, make sure Limit Frame Rate is off, because it caps the screen at 60Hz. Note that iOS can still frame-cap web content, so in Safari the lanes above 60 FPS may look similar even on a 120Hz iPhone.'],
  ['PS5 and Xbox', 'Turn on 120Hz output in the console video settings, use an HDMI 2.1 port and cable, and choose a game mode that supports 120Hz. If any of the three is missing, the console falls back to 60Hz.'],
  ['Gaming TV', 'Plug into the HDMI 2.1 or 4K120 labelled port, switch the picture mode to Game Mode, and turn on any auto low latency or instant game response option. The wrong port or a cinema picture mode caps the refresh rate and adds lag.'],
]

// Overdrive / response-time setting names by brand, so readers can find the
// right menu. Vendor menu names only; no model-specific claims.
const OVERDRIVE_NAMES: [string, string][] = [
  ['ASUS', 'Trace Free'],
  ['BenQ', 'AMA'],
  ['Acer', 'OverDrive (OD)'],
  ['LG', 'Response Time'],
  ['Samsung', 'Response Time'],
  ['Dell', 'Response Time / Overdrive'],
  ['MSI', 'Response Time'],
]

// Why a UFO test can read the wrong Hz. Practical fixes only, no invented stats.
const WRONG_HZ = [
  ['Windows display settings', 'Windows often defaults a new monitor to 60Hz. Go to Settings, System, Display, Advanced display and set the refresh rate to its highest option.'],
  ['Your cable', 'HDMI 2.0 can cap you at 120Hz at 1080p, so for 144Hz and above use DisplayPort 1.4 or HDMI 2.1. The cheap cable in the box is often the culprit.'],
  ['The right port', 'Plug into your graphics card, not the motherboard video output, and skip cheap adapters that limit bandwidth.'],
  ['Outdated GPU drivers', 'Old Nvidia or AMD drivers can output the wrong refresh rate. Update to the latest version and confirm the rate in your GPU control panel.'],
  ['Power saving', 'Laptops and phones drop the refresh rate on battery to save power. Plug in and switch to a high performance power mode.'],
  ['Browser and other tabs', 'Heavy tabs, screen recording, or a laggy extension can drag the measured rate down. Close them and run the test again.'],
  ['V-Sync or a frame cap', 'A cap set in your GPU control panel or a game can hold the browser to 60. Check your driver settings and turn off any global frame limit.'],
]

// === OWNER'S OWN RESULT ===
// TODO(owner-data): Phase 3 — replace with the owner's real monitor result.
// Fill in your real monitor result below and it renders in a highlighted box.
// Leave the string empty to render nothing. Example:
//   const OWNER_RESULT = 'On my LG 27GP850 the UFO test read 144 Hz and the 144 FPS lane was clearly smoother than 60, with only a faint trail.'
const OWNER_RESULT: string = '' // [YOUR RESULT HERE]

const WRAP: CSSProperties  = { maxWidth: '860px', margin: '0 auto', padding: '0 1.25rem' }
const H2:   CSSProperties  = { color: 'var(--text-primary)', fontSize: 'clamp(1.25rem, 3vw, 1.625rem)', fontWeight: 700, letterSpacing: '-0.02em', margin: '0 0 1rem' }
const H3:   CSSProperties  = { color: 'var(--accent)', fontSize: '1.0625rem', fontWeight: 600, margin: '0 0 0.75rem' }
const BODY: CSSProperties  = { color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '0.9375rem', margin: 0 }
const SEC:  CSSProperties  = { padding: '2.5rem 0', borderBottom: '1px solid var(--border-color)' }
const TH:   CSSProperties  = { color: 'var(--accent)', fontWeight: 600, padding: '0.75rem 1rem', textAlign: 'left', borderBottom: '1px solid var(--border-color)', whiteSpace: 'nowrap' as const, backgroundColor: 'var(--bg-card)' }
const TD:   CSSProperties  = { color: 'var(--text-secondary)', padding: '0.625rem 1rem', borderBottom: '1px solid var(--border-color)', fontSize: '0.9rem' }
const TD_A: CSSProperties  = { ...TD, color: 'var(--text-primary)', fontWeight: 600 }
const LINK: CSSProperties  = { color: 'var(--accent)' }

const STEP_NUM: CSSProperties = {
  width: '1.75rem', height: '1.75rem', borderRadius: '50%', flexShrink: 0,
  backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--accent)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 700,
}

export default function UFOTestPage() {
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
              UFO Test: Check Your FPS, Refresh Rate and Ghosting
            </h1>
            <p style={{ ...BODY, fontSize: '1rem', margin: 0 }}>
              Watch objects move at 30, 60, 120 and 144 FPS at once, see your real refresh rate, and spot motion blur and ghosting. Then <Link href="/tools/hz-detector" style={LINK}>measure your exact refresh rate</Link> or put two rates head to head in the <Link href="/tools/frame-comparison" style={LINK}>frame rate comparison tool</Link>.
            </p>
          </div>
          <ToolStage fullscreen>
            <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '0.75rem', overflow: 'hidden' }}>
              <UFOTest />
            </div>
          </ToolStage>
          <div style={{ ...WRAP, marginTop: '1.5rem' }}>
            <QuickAnswer>
              The UFO test (also called the alien test) animates objects at 30, 60, 120, and 144 FPS at the same time so you can see how much smoother high frame rates look. It also detects your real refresh rate and reveals ghosting, so you can tell whether your monitor shows every frame your GPU sends.
            </QuickAnswer>
            <nav aria-label="Jump to section" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem' }}>
              {[
                { href: '#enable-120hz', label: '120Hz setup' },
                { href: '#ghosting', label: 'Ghosting' },
                { href: '#wrong-hz', label: 'Wrong Hz fixes' },
              ].map(j => (
                <a
                  key={j.href}
                  href={j.href}
                  style={{
                    color: 'var(--accent)', border: '1px solid var(--border-color)',
                    borderRadius: '0.5rem', padding: '0.4rem 0.875rem', fontSize: '0.8125rem',
                    fontWeight: 600, textDecoration: 'none',
                  }}
                >
                  {j.label}
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* What is the UFO Test */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>What Is the UFO Test?</h2>
            <p style={BODY}>
              The UFO test shows four horizontal lanes with objects moving at different frame rates: 30, 60, 120, and 144 FPS. Each lane travels at the same on-screen speed but updates at a different rate, so the visual difference between 30 and 144 FPS is immediately obvious. The test also detects your real monitor refresh rate live and helps you spot ghosting and motion blur. It is the fastest way to see why gamers chase high frame rates and whether your screen can actually display them. You may also see this test called the alien FPS test or, in Spanish and Portuguese, the ovni test, but they all work the same way.
            </p>
          </div>
        </section>

        {/* How to use */}
        <section style={{ ...SEC, backgroundColor: 'var(--bg-secondary)' }}>
          <div style={WRAP}>
            <h2 style={H2}>How to Use the UFO Motion Test</h2>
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

        {/* Track data */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>What the FPS Lanes Mean</h2>
            <div style={{ overflowX: 'auto', marginBottom: '2rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '420px' }}>
                <thead>
                  <tr>{['Lane', 'Frame Rate', 'Frame Time', 'Best For'].map(h => <th key={h} style={TH}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {TRACKS.map((row, i) => (
                    <tr key={row.track} style={{ backgroundColor: i % 2 === 0 ? 'var(--bg-primary)' : 'var(--bg-card)' }}>
                      <td style={TD_A}>{row.track}</td>
                      <td style={{ ...TD, color: 'var(--accent)', fontWeight: 700 }}>{row.fps}</td>
                      <td style={TD}>{row.frameTime}</td>
                      <td style={TD}>{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 style={H3}>Can You Actually See the Difference?</h3>
            <p style={{ ...BODY, maxWidth: '720px' }}>
              Most people can see the difference between 30 and 60 FPS immediately. The jump from 60 to 144 FPS is more subtle but noticeable, especially in fast-moving games. Above 240 FPS the difference becomes very hard to see without specialized equipment.
            </p>
          </div>
        </section>

        {/* UFO Test at 120Hz */}
        <section id="enable-120hz" style={{ ...SEC, backgroundColor: 'var(--bg-secondary)', scrollMarginTop: '1.5rem' }}>
          <div style={WRAP}>
            <h2 style={H2}>UFO Test at 120Hz</h2>
            <p style={BODY}>
              At 120Hz your monitor draws a new frame every 8.3 milliseconds, twice as often as a 60Hz screen. In the UFO test the 120 FPS lane looks noticeably cleaner than the 60 FPS lane: the ball holds its shape instead of smearing, and the edges stay sharp while it moves. If you came here searching for &quot;ufo test 120 fps&quot;, push the speed slider higher and watch the 60 and 120 lanes next to each other, because the gap is easiest to see at high speed. If the 120 lane looks exactly like the 60 lane, your monitor is almost certainly running at 60Hz and cannot show the extra frames yet. Scroll down to the wrong-Hz section to fix that.
            </p>

            <h3 style={{ ...H3, marginTop: '1.5rem' }}>How to Enable 120Hz on Your Device</h3>
            <p style={{ ...BODY, marginBottom: '1rem' }}>
              120Hz is often switched off by default. Turn it on for your device, then rerun the test so the 120 FPS lane can pull clearly ahead of 60.
            </p>
            {/* TODO(owner-data): Phase 3 — add the owner's own measured device
                results here (e.g. phone model + detected Hz, console + TV port). */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', maxWidth: '720px' }}>
              {ENABLE_120.map(([label, text]) => (
                <p key={label} style={BODY}>
                  <strong style={{ color: 'var(--text-primary)' }}>{label}:</strong> {text}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* UFO Test at 144Hz, 165Hz and 240Hz */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>UFO Test at 144Hz, 165Hz and 240Hz</h2>
            <p style={{ ...BODY, marginBottom: '1.5rem' }}>
              Push past 120 and each step still shaves time off every frame. A 144Hz panel shows a frame every 6.9 ms, 165Hz every 6.1 ms, and 240Hz every 4.2 ms. The still image is identical at every rate. What changes is motion: the faster the refresh, the less the moving UFO blurs and the sharper fast flicks feel. The jump from 60 to 144 is obvious to most people, while 144 to 240 is subtle and you mostly feel it in fast games rather than see it in a demo like this. Match your in-game FPS to your refresh rate to get the full benefit, put any two rates head to head with the <Link href="/tools/frame-comparison" style={LINK}>frame rate comparison tool</Link>, and if you play a tactical shooter see our guide to <Link href="/blog/good-fps-for-valorant" style={LINK}>a good FPS for Valorant</Link>.
            </p>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '460px' }}>
                <thead>
                  <tr>{['Refresh Rate', 'Frame Time', 'Motion Blur', 'Best For'].map(h => <th key={h} style={TH}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {[
                    ['60Hz',  '16.7ms', 'Heavy blur',     'Web, video, casual gaming'],
                    ['120Hz', '8.3ms',  'Much sharper',   'Smooth gaming'],
                    ['144Hz', '6.9ms',  'Very sharp',     'Competitive gaming (most popular)'],
                    ['165Hz', '6.1ms',  'Very sharp',     'Competitive gaming'],
                    ['240Hz', '4.2ms',  'Near-perfect',   'Esports and fast FPS'],
                  ].map((row, i) => (
                    <tr key={row[0]} style={{ backgroundColor: i % 2 === 0 ? 'var(--bg-primary)' : 'var(--bg-card)' }}>
                      <td style={{ ...TD, color: 'var(--accent)', fontWeight: 700 }}>{row[0]}</td>
                      <td style={TD}>{row[1]}</td>
                      <td style={TD}>{row[2]}</td>
                      <td style={TD}>{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Why it is called the alien test */}
        <section style={{ ...SEC, backgroundColor: 'var(--bg-secondary)' }}>
          <div style={WRAP}>
            <h2 style={H2}>Why It Is Called the Alien Test</h2>
            <p style={BODY}>
              Ever searched &quot;alien test&quot; or &quot;alien fps test&quot; and landed on a page full of little flying saucers? That is this test. The moving object is a UFO, so people call it the alien test, the alien refresh rate test, or the alien Hz test. In Spanish and Portuguese it is the ovni test, because ovni is their word for UFO. It is all the same motion test. The name is not official and there is no actual alien involved, just a glowing disc that moves across the screen so your eyes have something to lock onto while you judge smoothness and ghosting.
            </p>
          </div>
        </section>

        {/* Ghosting & motion blur */}
        <section id="ghosting" style={{ ...SEC, scrollMarginTop: '1.5rem' }}>
          <div style={WRAP}>
            <h2 style={H2}>Ghosting and Motion Blur: What to Look For</h2>
            <p style={BODY}>
              Beyond frame rate, the UFO test reveals two things about your panel quality. Motion blur is the soft smearing you see on every LCD because each frame is held in place until the next one arrives, called sample-and-hold blur. Ghosting is different: it is a faint trail left behind the UFO because the pixels physically cannot change color fast enough. A little blur is normal, but a long dark trail means a slow panel.
            </p>
            <h3 style={{ ...H3, marginTop: '1.5rem' }}>Ghosting by panel type</h3>
            <div style={{ overflowX: 'auto', marginTop: '0.75rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '420px' }}>
                <thead>
                  <tr>{['Panel', 'Response Time', 'Ghosting'].map(h => <th key={h} style={TH}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {[
                    ['TN',   '0.5-2ms',     'None to minimal'],
                    ['IPS',  '1-5ms',       'Low to mild'],
                    ['VA',   '4-12ms',      'Moderate to heavy'],
                    ['OLED', '0.1ms',       'Virtually none'],
                  ].map((row, i) => (
                    <tr key={row[0]} style={{ backgroundColor: i % 2 === 0 ? 'var(--bg-primary)' : 'var(--bg-card)' }}>
                      <td style={TD_A}>{row[0]}</td>
                      <td style={TD}>{row[1]}</td>
                      <td style={TD}>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 style={{ ...H3, marginTop: '1.75rem' }}>Overdrive Setting Names by Brand</h3>
            <p style={{ ...BODY, maxWidth: '720px', marginBottom: '1rem' }}>
              Overdrive speeds up pixel transitions to cut ghosting, but every brand hides it under a different menu name. Find yours below, change it one step at a time, and after each step switch the ghosting background toggle above (dark, light and grey) to re-check: you want the shortest trail with no bright halo running ahead of the UFO.
            </p>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '320px' }}>
                <thead>
                  <tr>{['Brand', 'Overdrive Setting Name'].map(h => <th key={h} style={TH}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {OVERDRIVE_NAMES.map(([brand, name], i) => (
                    <tr key={brand} style={{ backgroundColor: i % 2 === 0 ? 'var(--bg-primary)' : 'var(--bg-card)' }}>
                      <td style={TD_A}>{brand}</td>
                      <td style={TD}>{name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Why my UFO test shows the wrong Hz */}
        <section id="wrong-hz" style={{ ...SEC, backgroundColor: 'var(--bg-secondary)', scrollMarginTop: '1.5rem' }}>
          <div style={WRAP}>
            <h2 style={H2}>Why My UFO Test Shows the Wrong Hz</h2>
            <p style={{ ...BODY, marginBottom: '1.5rem' }}>
              Seeing 60Hz when you paid for a 144Hz monitor? The test reads the real frame rate your browser is getting, so a wrong number almost always means something upstream is capping it. Work through these in order.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', maxWidth: '720px' }}>
              {WRONG_HZ.map(([label, text]) => (
                <p key={label} style={BODY}>
                  <strong style={{ color: 'var(--text-primary)' }}>{label}:</strong> {text}
                </p>
              ))}
            </div>
            <p style={{ ...BODY, marginTop: '1.5rem' }}>
              Still stuck at 60 after all of that? Confirm your real number with the <Link href="/tools/hz-detector" style={LINK}>monitor Hz detector</Link>, then check the accuracy tips lower down the page.
            </p>
          </div>
        </section>

        {/* How to use on phone or tablet */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>How to Use the UFO Test on a Phone or Tablet</h2>
            <p style={BODY}>
              The UFO test works right in your phone or tablet browser, no app needed. Open this page in Chrome, Safari, or any modern mobile browser and the test starts on its own. A few tips for mobile: turn the screen brightness up, because dark rooms and dim screens make ghosting much harder to judge. Leave the phone on charge or in performance mode, since battery savers quietly lower the refresh rate on a lot of phones. Many newer phones run 90Hz or 120Hz screens, so the smoother lanes should look noticeably cleaner than 60. Hold the device steady and watch one lane at a time. Want to also check your reflexes on that screen? Try the <Link href="/tools/fps-reaction-test" style={LINK}>FPS reaction test</Link> next.
            </p>
          </div>
        </section>

        {/* How to read results */}
        <section style={{ ...SEC, backgroundColor: 'var(--bg-secondary)' }}>
          <div style={WRAP}>
            <h2 style={H2}>How to Read Your UFO Test Results</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '720px' }}>
              <p style={BODY}><strong style={{ color: 'var(--text-primary)' }}>Sharp UFO, no trail:</strong> excellent. Your panel is fast and overdrive is set correctly. Nothing to fix.</p>
              <p style={BODY}><strong style={{ color: 'var(--text-primary)' }}>Faint shadow behind it:</strong> mild ghosting. Try raising your monitor overdrive setting one level in the OSD menu.</p>
              <p style={BODY}><strong style={{ color: 'var(--text-primary)' }}>Long dark smear:</strong> heavy ghosting, common on slow VA panels. Increase overdrive or consider a faster monitor.</p>
              <p style={BODY}><strong style={{ color: 'var(--text-primary)' }}>Bright white halo ahead of it:</strong> overdrive overshoot. Your setting is too high, so lower it one step.</p>
              <p style={BODY}><strong style={{ color: 'var(--text-primary)' }}>All lanes look identical:</strong> your monitor is capped at 60Hz. Check Windows display settings and your cable, then run our <Link href="/tools/hz-detector" style={LINK}>monitor Hz detector</Link> to confirm your real refresh rate.</p>
            </div>
          </div>
        </section>

        {/* FPS vs Hz */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>FPS vs Hz: Why Your Monitor Is the Bottleneck</h2>
            <p style={BODY}>
              FPS is how many frames your GPU generates each second. Hz is how many times your monitor physically refreshes each second. Your monitor is the final gatekeeper. A 60Hz screen can only show 60 unique frames per second no matter how powerful your GPU is, which is exactly why the UFO test caps at 60 on a 60Hz monitor even when your PC is pushing 300 FPS. The extra frames queue up and get thrown away. This is the difference between a UFO test and a software FPS counter: a counter like MSI Afterburner tells you what your GPU produced, while the UFO test shows you what your monitor actually displayed and what your eyes really saw.
            </p>
          </div>
        </section>

        {/* The science behind the test */}
        <section style={{ ...SEC, backgroundColor: 'var(--bg-secondary)' }}>
          <div style={WRAP}>
            <h2 style={H2}>The Science Behind the Test</h2>
            <p style={BODY}>
              On this test the UFO moves at the same on-screen speed on every lane while each lane commits its position at its own frame rate. At 30 FPS each update is held for 33 milliseconds, long enough to create visible steps and blur as your eyes track it. At 144 FPS updates arrive every 6.9 milliseconds and the motion looks far cleaner. Three things are happening at once.
            </p>
            <h3 style={{ ...H3, marginTop: '1.5rem' }}>Sample and hold</h3>
            <p style={BODY}>
              Modern LCD and OLED screens hold each frame still until the next refresh. Your eyes move continuously but the image stays frozen, and that mismatch is what creates retinal blur at lower frame rates.
            </p>
            <h3 style={{ ...H3, marginTop: '1.25rem' }}>Persistence of vision</h3>
            <p style={BODY}>
              Your visual system blends images that appear in rapid sequence. At 30 FPS the gap between frames is long enough that motion looks choppy. At 144 FPS the gaps are so short the motion looks fluid and continuous.
            </p>
            <h3 style={{ ...H3, marginTop: '1.25rem' }}>Motion picture response time</h3>
            <p style={BODY}>
              MPRT describes how much blur your eye perceives during motion, which is different from the Gray-to-Gray (GtG) response time on monitor spec sheets. MPRT is what actually matters for how a game feels, and the display engineers at <a href="https://blurbusters.com" target="_blank" rel="noopener" style={LINK}>Blur Busters</a> have documented it in depth. A browser test cannot measure MPRT as a number, but watching a moving object is the easiest way to see the effect it describes.
            </p>
          </div>
        </section>

        {/* Mouse polling rate */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>Why FPS Drops When You Move the Mouse</h2>
            <p style={BODY}>
              Noticed the frame rate dip while you move the mouse during the test? That is a real, documented issue, not a glitch on your end. High polling rate mice (1000Hz and above) fire a lot of interrupt requests at the CPU every second, and on some systems that overhead disrupts the browser rendering thread and causes frame drops during movement. Microsoft shipped Windows 11 updates to improve high-frequency mouse input handling. If you see it, lower your mouse polling rate to 500Hz for the test, or simply let the UFO run without touching the mouse.
            </p>
          </div>
        </section>

        {/* Accuracy tips */}
        <section style={{ ...SEC, backgroundColor: 'var(--bg-secondary)' }}>
          <div style={WRAP}>
            <h2 style={H2}>How to Get the Most Accurate UFO Test Results</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', maxWidth: '720px' }}>
              <p style={BODY}><strong style={{ color: 'var(--text-primary)' }}>Turn off G-Sync or FreeSync:</strong> variable refresh rate adjusts your monitor on the fly, which can make the spacing between UFO positions uneven and harder to read. Disable it before testing.</p>
              <p style={BODY}><strong style={{ color: 'var(--text-primary)' }}>Close background tabs and apps:</strong> Discord, Spotify, and other programs eating CPU or GPU time can throw off frame pacing and skew the result.</p>
              <p style={BODY}><strong style={{ color: 'var(--text-primary)' }}>Plug in your laptop:</strong> battery saver throttles both CPU and GPU, which directly caps your browser frame rate. Always test on power.</p>
            </div>
          </div>
        </section>

        {OWNER_RESULT && (
          <section style={SEC}>
            <div style={WRAP}>
              <h2 style={H2}>My Own UFO Test Result</h2>
              <p style={BODY}>{OWNER_RESULT}</p>
            </div>
          </section>
        )}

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

        <RelatedTools toolIds={['fps-test', 'hz-detector', 'frame-comparison']} />
      </div>
    </>
  )
}
