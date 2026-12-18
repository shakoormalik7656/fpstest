import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import { Shield, UserX, Globe, Gauge, Monitor, BarChart2, Zap, Tv, MousePointer } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import FPSMeter from '@/components/tools/FPSMeter'
import ToolStage from '@/components/ui/ToolStage'
import FPSGraph from '@/components/ui/FPSGraph'
import FAQAccordion from '@/components/ui/FAQAccordion'
import { TOOLS } from '@/lib/constants'
import ScrollToButton from '@/components/ui/ScrollToButton'
import { buildHowToSchema } from '@/lib/schema'

// ── Types ──────────────────────────────────────────────────────────
interface FaqItem {
  question: string
  answer: string
}

const ICON_MAP: Record<string, LucideIcon> = {
  Gauge, Monitor, BarChart2, Zap, Tv, MousePointer,
}

// ── Static data ────────────────────────────────────────────────────
const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is an FPS test?',
    answer:
      'An FPS test measures how many frames per second your browser or system renders. Our free fps tester uses requestAnimationFrame to count real frames and shows live results including current FPS, average FPS, min, max, frame time, and stability score.',
  },
  {
    question: 'What is a good FPS for gaming?',
    answer:
      '60 FPS is the minimum for smooth gameplay. Competitive FPS games benefit from 144 FPS or higher. For casual games and browsing, 30-60 FPS is acceptable. Our fps test tool shows you exactly where your system stands.',
  },
  {
    question: 'How do I test my FPS online?',
    answer:
      "Click the Run FPS Test button on this page. The test runs for 10 seconds using your browser's requestAnimationFrame API and shows live frame rate data. No download or signup needed.",
  },
  {
    question: 'What is frame time in an FPS test?',
    answer:
      'Frame time is how long each frame takes to render, measured in milliseconds. At 60 FPS the frame time is 16.7ms. At 144 FPS it drops to 6.9ms. Lower frame time means smoother, more consistent gameplay.',
  },
  {
    question: 'Why is my browser FPS lower than my game FPS?',
    answer:
      "Browser FPS and game FPS are separate. Games use your GPU directly via DirectX or Vulkan. Browsers use a sandboxed rendering engine. A browser fps test tells you about your system's baseline rendering performance, not your in-game performance.",
  },
  {
    question: 'Does higher FPS reduce input lag?',
    answer:
      'Yes. Higher FPS means your system produces frames more frequently, which reduces the time between your input and the visual response on screen. At 144 FPS the theoretical input lag from frame timing alone drops to under 7ms versus 16.7ms at 60 FPS.',
  },
  {
    question: 'Where can I see the difference between 30, 60 and 144 FPS?',
    answer:
      'Our free UFO Motion Test animates objects at 30, 60, 120, and 144 frames per second on parallel tracks, so the smoothness gap between low and high frame rates is visible at a glance. Find it at fpstest.pro/tools/ufo-test.',
  },
  {
    question: 'What is 1% low FPS and why does it matter?',
    answer:
      'The 1% low averages your slowest 1% of frames, capturing the dips and micro-stutters you actually feel while gaming. A high average FPS means little if your 1% low keeps crashing. Our FPS tester reports the 1% low plus your single worst frame so you can spot frame pacing problems.',
  },
  {
    question: 'Is this a free FPS checker with no download?',
    answer:
      'Yes. This is a 100% free online FPS checker that runs entirely in your browser. There is no download, no signup, and no software to install. Just click Run FPS Test and you get live results on PC, laptop, or mobile.',
  },
]

const FPS_RANGES = [
  { range: '15–29 FPS',  experience: 'Very choppy, nearly unplayable',        bestFor: 'Casual browsing only' },
  { range: '30–59 FPS',  experience: 'Playable but noticeable lag',            bestFor: 'Casual games, strategy' },
  { range: '60–109 FPS', experience: 'Smooth, good for most games',            bestFor: 'Shooters, action games' },
  { range: '110–144 FPS',experience: 'Very smooth, competitive edge',          bestFor: 'Esports, FPS games' },
  { range: '144+ FPS',   experience: 'Ultra smooth, maximum responsiveness',   bestFor: 'Pro gaming, tournaments' },
]

const MONITOR_CARDS = [
  { hz: '60Hz Monitor',  target: 'Target: 60 FPS',  desc: 'Standard monitors, office screens, budget displays' },
  { hz: '144Hz Monitor', target: 'Target: 144 FPS', desc: 'Gaming monitors, esports setups, mid-range builds' },
  { hz: '240Hz Monitor', target: 'Target: 240 FPS', desc: 'Pro gaming, tournaments, high-end builds' },
]


const AFFECTS_FPS = [
  'GPU (graphics card), the biggest factor in gaming FPS',
  'CPU handles game logic, AI, and physics calculations',
  'RAM speed: faster RAM reduces bottlenecks',
  'Background apps: close Chrome tabs and apps before testing',
  'Display resolution: higher resolution needs more GPU power',
  'Game settings: lower shadows and post-processing for more FPS',
  'Browser: Chrome typically scores highest in browser FPS tests',
]

const TRUST_BADGES = [
  { Icon: Shield, label: 'No Download' },
  { Icon: UserX,  label: 'No Signup' },
  { Icon: Globe,  label: 'Works on PC, Mobile & Tablet' },
]

// ── JSON-LD ────────────────────────────────────────────────────────
const WEB_APP_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'FPS Test',
  url: 'https://fpstest.pro',
  description: 'Free browser-based FPS tester. Check your frame rate, frame time, and stability score instantly.',
  applicationCategory: 'GameApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
}

const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'FPS Test',
  url: 'https://fpstest.pro',
}

const HOME_STEPS = [
  'Click the Run FPS Test button above',
  'Wait 10 seconds while the tool measures your frame rate',
  'See your live FPS, frame time, min, max, and stability score',
  'Get your performance rating and score out of 100',
]

const HOWTO_SCHEMA = buildHowToSchema(
  'How to Test Your FPS Online',
  HOME_STEPS.map(s => ({ name: s, text: s })),
)

// ── Metadata ──────────────────────────────────────────────────────
const HOME_TITLE = 'FPS Test: Free Online Frame Rate Test for PC & Browser'
const HOME_DESC =
  'Run a free FPS test in your browser. Check live frame rate, 1% low, frame time and stability with a performance score. No download, no signup.'

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESC,
  alternates: { canonical: 'https://fpstest.pro' },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESC,
    url: 'https://fpstest.pro',
    type: 'website',
    siteName: 'FPS Test',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'FPS Test: free online FPS tester' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESC,
    images: ['/og-image.png'],
  },
}

// ── Shared style tokens ────────────────────────────────────────────
const WRAP: CSSProperties  = { maxWidth: '1200px', margin: '0 auto', padding: '0 1.25rem' }
const CARD: CSSProperties  = { backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '0.75rem' }
const H2_S: CSSProperties  = { color: 'var(--text-primary)', fontSize: 'clamp(1.375rem, 3vw, 1.875rem)', fontWeight: 700, letterSpacing: '-0.02em', margin: '0 0 1rem' }
const H3_S: CSSProperties  = { color: 'var(--accent)', fontSize: '1.125rem', fontWeight: 600, margin: '0 0 0.75rem' }
const BODY_S: CSSProperties = { color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.9375rem', margin: 0 }

// ── Page ──────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEB_APP_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HOWTO_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }} />

      <div style={{ backgroundColor: 'var(--bg-primary)' }}>

        {/* ── S1: HERO ──────────────────────────────────────── */}
        <section className="section-pad" style={{ borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ ...WRAP, maxWidth: '820px' }}>
            <h1 style={{ color: 'var(--text-primary)', fontSize: 'clamp(2rem, 5vw, 3.125rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.15, margin: '0 0 1.25rem' }}>
              FPS Test: Check Your Real Browser Frame Rate Free
            </h1>
            <p style={{ ...BODY_S, fontSize: '1.0625rem', maxWidth: '640px', marginBottom: '2rem' }}>
              A free browser-based FPS tester. Run the quick check below for your live frame rate, frame time and stability score in seconds, or open the full benchmark for 1% low and dropped frames. No download, no signup, works on any device.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.75rem' }}>
              <ScrollToButton
                targetId="tool"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.375rem',
                  padding: '0.8rem 2rem', backgroundColor: 'var(--accent)', color: 'var(--bg-primary)',
                  borderRadius: '0.5rem', fontWeight: 700, fontSize: '0.9375rem', border: 'none', cursor: 'pointer',
                }}
              >
                Run FPS Test →
              </ScrollToButton>
              <Link
                href="/tools/fps-test"
                style={{
                  display: 'inline-flex', alignItems: 'center',
                  padding: '0.8rem 1.5rem', border: '1px solid var(--border-color)',
                  color: 'var(--text-secondary)', borderRadius: '0.5rem',
                  fontWeight: 500, fontSize: '0.9375rem', background: 'none', textDecoration: 'none',
                }}
              >
                Full FPS benchmark →
              </Link>
            </div>

            {/* Trust badges */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem' }}>
              {TRUST_BADGES.map(({ Icon, label }) => (
                <span
                  key={label}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.375rem',
                    padding: '0.3rem 0.875rem',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '999px', color: 'var(--accent)',
                    fontSize: '0.75rem', fontWeight: 500,
                  }}
                >
                  <Icon size={12} />
                  <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── S2: TOOL EMBED ────────────────────────────────── */}
        <section id="tool" className="section-pad" style={{ backgroundColor: 'var(--bg-secondary)', scrollMarginTop: '1.5rem' }}>
          <div style={{ ...WRAP, marginBottom: '1rem' }}>
            <h2 style={H2_S}>Quick FPS Check - Live Results</h2>
          </div>
          <ToolStage fullscreen>
            <div style={{ ...CARD, overflow: 'hidden' }}>
              <FPSMeter />
            </div>
          </ToolStage>
          <div style={{ ...WRAP, marginTop: '1.25rem' }}>
            <p style={{ ...BODY_S, maxWidth: '680px', fontSize: '0.875rem' }}>
              This is the fast FPS check: requestAnimationFrame measures your actual browser rendering speed and results update in real time with average fps, 1% low, worst frame, minimum fps, maximum fps, frame time in milliseconds, jitter, and a stability percentage. It runs for 10 seconds and gives you a final performance score. Because browsers sync rendering to your screen, the result is capped at your display&apos;s refresh rate. Need dropped frames, p95 and p99 frame times, or a 30 second run? Open the <Link href="/tools/fps-test" style={{ color: 'var(--accent)' }}>full FPS benchmark</Link>.
            </p>
          </div>
        </section>

        {/* ── S3: WHAT IS FPS ───────────────────────────────── */}
        <section id="how-it-works" className="section-pad">
          <div style={WRAP}>
            <h2 style={H2_S}>What Is FPS and Why Does It Matter for Gaming?</h2>

            <div style={{ maxWidth: '760px', display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
              <p style={BODY_S}>
                FPS stands for frames per second. It measures how many individual images your system renders every second. The higher your FPS, the smoother and more responsive your game feels. A low FPS causes stuttering, lag, and missed shots.
              </p>
              <p style={BODY_S}>
                Most competitive gamers aim for 60 FPS minimum. At 60 FPS, motion feels smooth and input lag drops to acceptable levels. Serious FPS players push for 144 FPS or higher because the difference in responsiveness is real and measurable.
              </p>
              <p style={BODY_S}>
                Your browser FPS reflects how well your system handles rendering tasks. If your browser struggles to hit 60 FPS on a simple canvas test, your games are likely running below their potential too.
              </p>
            </div>

            <h3 style={H3_S}>FPS Ranges Explained</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '480px' }}>
                <thead>
                  <tr style={{ backgroundColor: 'var(--bg-card)' }}>
                    {['FPS Range', 'Experience', 'Best For'].map((h) => (
                      <th key={h} style={{ color: 'var(--accent)', fontWeight: 600, padding: '0.875rem 1rem', textAlign: 'left', borderBottom: '1px solid var(--border-color)', whiteSpace: 'nowrap' }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {FPS_RANGES.map((row, i) => (
                    <tr key={row.range} style={{ backgroundColor: i % 2 === 0 ? 'var(--bg-primary)' : 'var(--bg-card)' }}>
                      <td style={{ color: 'var(--accent)', fontWeight: 700, padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', whiteSpace: 'nowrap' }}>
                        {row.range}
                      </td>
                      <td style={{ color: 'var(--text-secondary)', padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)' }}>
                        {row.experience}
                      </td>
                      <td style={{ color: 'var(--text-secondary)', padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)' }}>
                        {row.bestFor}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── S4: HOW TO TEST FPS ───────────────────────────── */}
        <section className="section-pad" style={{ backgroundColor: 'var(--bg-secondary)' }}>
          <div style={WRAP}>
            <h2 style={H2_S}>How to Test Your FPS Online</h2>

            <ol style={{ listStyle: 'none', margin: '0 0 2.5rem', padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              {HOME_STEPS.map((step, i) => (
                <li key={i} style={{ ...CARD, padding: '1.25rem' }}>
                  <div style={{
                    width: '2rem', height: '2rem', borderRadius: '50%',
                    backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--accent)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.875rem',
                  }}>
                    <span style={{ color: 'var(--accent)', fontSize: '0.8125rem', fontWeight: 700 }}>{i + 1}</span>
                  </div>
                  <p style={BODY_S}>{step}</p>
                </li>
              ))}
            </ol>

            <h3 style={H3_S}>How to Test FPS in Games</h3>
            <p style={{ ...BODY_S, maxWidth: '760px' }}>
              Most games have a built-in FPS counter. In Steam games press Shift+Tab and enable the FPS overlay. In Valorant type /fps in console. In Fortnite go to Settings, Video, then enable Show FPS. For any game, you can also use MSI Afterburner or the Windows Xbox Game Bar (Win+G) to display an FPS overlay.
            </p>
          </div>
        </section>

        {/* ── S4.6: FRAME RATE VS REFRESH RATE ──────────────── */}
        <section className="section-pad">
          <div style={WRAP}>
            <h2 style={H2_S}>Frame Rate vs Refresh Rate: What Is the Difference?</h2>
            <div style={{ maxWidth: '760px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <p style={BODY_S}>
                FPS (frames per second) is how many frames your system produces. Refresh rate (measured in Hz) is how many times your monitor redraws the screen each second. They are not the same thing, and your monitor is the final bottleneck. A 60Hz monitor can only display 60 frames per second no matter how many your GPU pushes, so running 240 FPS on a 60Hz screen wastes most of those frames.
              </p>
              <p style={BODY_S}>
                Want to see this with your own eyes? The <Link href="/tools/ufo-test" style={{ color: 'var(--accent)' }}>UFO FPS test</Link> animates objects at 30, 60, 120, and 144 FPS side by side so you can spot the difference instantly. To find your screen&apos;s real refresh rate, run the <Link href="/tools/hz-detector" style={{ color: 'var(--accent)' }}>monitor Hz detector</Link>. And if you care about the dips that cause stutter, the <Link href="/tools/fps-test" style={{ color: 'var(--accent)' }}>full FPS benchmark</Link> reports your 1% low, dropped frames and p99 frame time.
              </p>
            </div>
          </div>
        </section>

        {/* ── S4.5: FPS GRAPH ───────────────────────────────── */}
        <section className="section-pad">
          <div style={WRAP}>
            <h2 style={H2_S}>Your Browser&apos;s Frame Rate, Live</h2>
            <p style={{ ...BODY_S, maxWidth: '680px', marginBottom: '1.5rem' }}>
              This graph measures your browser&apos;s real frame rate right now, while you read this page. Scroll, switch tabs, or open other apps and watch how the line reacts. It is capped by your display&apos;s refresh rate, so a flat line at 60 or 144 is a healthy result.
            </p>
            <div style={{ ...CARD, padding: '1.5rem' }}>
              <FPSGraph />
            </div>
          </div>
        </section>

        {/* ── S5: FPS BENCHMARKS ────────────────────────────── */}
        <section className="section-pad" style={{ backgroundColor: 'var(--bg-secondary)' }}>
          <div style={WRAP}>
            <h2 style={H2_S}>FPS Benchmarks by Monitor Type</h2>
            <p style={{ ...BODY_S, maxWidth: '720px', marginBottom: '2rem' }}>
              Your monitor refresh rate sets the ceiling for useful FPS. Running 200 FPS on a 60Hz monitor wastes GPU power because your screen can only show 60 frames per second anyway. Match your FPS target to your monitor.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
              {MONITOR_CARDS.map(({ hz, target, desc }) => (
                <div key={hz} style={{ ...CARD, padding: '1.5rem', borderTop: '3px solid var(--accent)' }}>
                  <p style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '1rem', margin: '0 0 0.375rem' }}>{hz}</p>
                  <p style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '1.25rem', margin: '0 0 0.625rem' }}>{target}</p>
                  <p style={{ ...BODY_S, fontSize: '0.875rem' }}>{desc}</p>
                </div>
              ))}
            </div>

            <h3 style={H3_S}>What Affects Your FPS?</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '720px' }}>
              {AFFECTS_FPS.map((item) => (
                <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem', color: 'var(--text-secondary)', fontSize: '0.9375rem', lineHeight: 1.6 }}>
                  <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '0.1em' }}>▸</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── S6: TOOLS GRID ────────────────────────────────── */}
        <section className="section-pad" id="tools">
          <div style={WRAP}>
            <h2 style={H2_S}>More Free Gaming Performance Tests</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              {TOOLS.filter(t => t.id !== 'fps-test').map((tool) => {
                const Icon = ICON_MAP[tool.icon] ?? Gauge
                return (
                  <Link
                    key={tool.id}
                    href={tool.href}
                    style={{ textDecoration: 'none' }}
                  >
                    <div className="tool-card" style={{ ...CARD, padding: '1.25rem', cursor: 'pointer', transition: 'border-color 0.15s' }}>
                      <div style={{ marginBottom: '0.75rem', color: 'var(--accent)' }}>
                        <Icon size={24} strokeWidth={1.5} />
                      </div>
                      <p style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9375rem', margin: '0 0 0.375rem' }}>{tool.name}</p>
                      <p style={{ ...BODY_S, fontSize: '0.875rem' }}>{tool.desc}</p>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>

        {/* ── S7: FAQ ───────────────────────────────────────── */}
        <section className="section-pad" style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: 'none' }}>
          <div style={WRAP}>
            <h2 style={{ ...H2_S, margin: '0 0 2rem' }}>Frequently Asked Questions</h2>
            <FAQAccordion items={FAQ_ITEMS} />
          </div>
        </section>

      </div>
    </>
  )
}
