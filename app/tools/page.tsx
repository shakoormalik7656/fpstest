import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import { Gauge, Monitor, BarChart2, Zap, Tv, MousePointer } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { TOOLS } from '@/lib/constants'

const ICON_MAP: Record<string, LucideIcon> = {
  Gauge, Monitor, BarChart2, Zap, Tv, MousePointer,
}

// Two-sentence description per tool: what it measures, and when to use it.
const TOOL_DETAILS: Record<string, string> = {
  'fps-test':
    'Measures your real browser frame rate with average FPS, 1% low, frame time, jitter, and a stability score. Start here if you want a full benchmark of how smoothly your system renders.',
  'ufo-test':
    'Animates objects at 30, 60, 120, and 144 FPS at once so you can see the smoothness difference and detect your real refresh rate. Use it when you want to see high FPS with your own eyes or check for ghosting.',
  'frame-comparison':
    'Shows any two frame rates side by side so you can compare the motion directly. Use it to decide whether a jump from 60 to 144 FPS is worth it for you.',
  'fps-reaction-test':
    'Measures your visual reaction time in milliseconds across five rounds. Use it to benchmark your reflexes and track improvement over time.',
  'hz-detector':
    "Detects your monitor's real refresh rate in a few seconds, in any browser. Use it when your screen feels slow or you are not sure a 144Hz display is actually running at 144Hz.",
  'input-lag-test':
    'Measures the delay between your click and the next rendered frame in your browser. Use it to get a rough feel for your display and system responsiveness.',
}

const WHICH_TEST: { goal: string; tool: string; href: string }[] = [
  { goal: 'Check my real frame rate',        tool: 'FPS Test',            href: '/tools/fps-test' },
  { goal: 'See high FPS with my own eyes',   tool: 'UFO Motion Test',     href: '/tools/ufo-test' },
  { goal: 'Compare two frame rates',         tool: 'Frame Comparison',    href: '/tools/frame-comparison' },
  { goal: 'Test my gaming reflexes',         tool: 'FPS Reaction Test',   href: '/tools/fps-reaction-test' },
  { goal: 'Find my monitor refresh rate',    tool: 'Monitor Hz Detector', href: '/tools/hz-detector' },
  { goal: 'Measure response latency',        tool: 'Input Lag Test',      href: '/tools/input-lag-test' },
]

export const metadata: Metadata = {
  title: 'All FPS Testing Tools — Free Browser Gaming Tests',
  description:
    'Six free browser-based FPS and gaming performance tools. FPS meter, UFO motion test, frame comparison, reaction test, Hz detector and input lag test.',
  alternates: { canonical: 'https://fpstest.pro/tools' },
  openGraph: {
    title: 'All FPS Testing Tools — Free Browser Gaming Tests',
    description:
      'Six free browser-based FPS and gaming performance tools. FPS meter, UFO motion test, frame comparison, reaction test, Hz detector and input lag test.',
    url: 'https://fpstest.pro/tools',
    siteName: 'FPS Test',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'FPS Test - Free Online FPS Tester' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'All FPS Testing Tools — Free Browser Gaming Tests',
    description:
      'Six free browser-based FPS and gaming performance tools. FPS meter, UFO motion test, frame comparison, reaction test, Hz detector and input lag test.',
    images: ['/og-image.png'],
  },
}

const COLLECTION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Free FPS Testing Tools',
  description: 'Six free browser-based FPS and gaming performance tools.',
  url: 'https://fpstest.pro/tools',
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: TOOLS.map((tool, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: tool.name,
      url: `https://fpstest.pro${tool.href}`,
    })),
  },
  hasPart: TOOLS.map(tool => ({
    '@type': 'WebApplication',
    name: tool.name,
    description: tool.desc,
    url: `https://fpstest.pro${tool.href}`,
    applicationCategory: 'GameApplication',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  })),
}

const WRAP: CSSProperties = { maxWidth: '1000px', margin: '0 auto', padding: '0 1.25rem' }
const CARD: CSSProperties = {
  backgroundColor: 'var(--bg-card)',
  border: '1px solid var(--border-color)',
  borderRadius: '0.75rem',
}
const H2: CSSProperties = { color: 'var(--text-primary)', fontSize: 'clamp(1.25rem, 3vw, 1.625rem)', fontWeight: 700, letterSpacing: '-0.02em', margin: '0 0 1rem' }
const BODY: CSSProperties = { color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '0.9375rem', margin: '0 0 1rem' }
const TH: CSSProperties = { color: 'var(--accent)', fontWeight: 600, padding: '0.75rem 1rem', textAlign: 'left', borderBottom: '1px solid var(--border-color)', whiteSpace: 'nowrap' as const, backgroundColor: 'var(--bg-card)' }
const TD: CSSProperties = { color: 'var(--text-secondary)', padding: '0.625rem 1rem', borderBottom: '1px solid var(--border-color)', fontSize: '0.9rem' }

export default function ToolsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(COLLECTION_SCHEMA) }} />
    <div style={{ backgroundColor: 'var(--bg-primary)' }}>
      <section style={{ padding: '3rem 0 2rem', borderBottom: '1px solid var(--border-color)' }}>
        <div style={WRAP}>
          <h1
            style={{
              color: 'var(--text-primary)',
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              margin: '0 0 1rem',
            }}
          >
            Free FPS Testing Tools
          </h1>
          <div style={{ maxWidth: '720px' }}>
            <p style={BODY}>
              These six tools measure different parts of how your games look and feel, and they all run free in your browser with no download or signup. Frame rate, refresh rate, reaction time, and input lag are related but separate: your GPU produces frames, your monitor decides how many of them you actually see, and the delay between your click and the screen shapes how responsive everything feels. Measuring each one tells you where your setup is strong and where it holds you back.
            </p>
            <p style={{ ...BODY, margin: 0 }}>
              If you are not sure where to begin, start with the <Link href="/tools/fps-test" style={{ color: 'var(--accent)' }}>FPS Test</Link>. It gives you the fullest picture of how smoothly your system renders, including the 1% low frame rate that reveals stutter the average hides. From there, use the <Link href="/tools/ufo-test" style={{ color: 'var(--accent)' }}>UFO Motion Test</Link> to see the difference high frame rates make, the <Link href="/tools/hz-detector" style={{ color: 'var(--accent)' }}>Monitor Hz Detector</Link> to confirm your screen&apos;s real refresh rate, and the reaction and input lag tests to measure the human and hardware delays on top. The table lower down maps common goals to the right tool.
            </p>
          </div>
        </div>
      </section>

      <section style={{ padding: '2.5rem 0' }}>
        <div style={WRAP}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1rem',
            }}
          >
            {TOOLS.map((tool) => {
              const Icon = ICON_MAP[tool.icon] ?? Gauge
              return (
                <Link key={tool.id} href={tool.href} style={{ textDecoration: 'none' }}>
                  <div
                    className="tool-card"
                    style={{ ...CARD, padding: '1.5rem', cursor: 'pointer', transition: 'border-color 0.15s' }}
                  >
                    <div style={{ marginBottom: '0.875rem', color: 'var(--accent)' }}>
                      <Icon size={28} strokeWidth={1.5} />
                    </div>
                    <p
                      style={{
                        color: 'var(--text-primary)',
                        fontWeight: 700,
                        fontSize: '1rem',
                        margin: '0 0 0.5rem',
                      }}
                    >
                      {tool.name}
                    </p>
                    <p
                      style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.875rem',
                        lineHeight: 1.6,
                        margin: 0,
                      }}
                    >
                      {TOOL_DETAILS[tool.id] ?? tool.desc}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section style={{ padding: '0 0 3.5rem' }}>
        <div style={WRAP}>
          <h2 style={H2}>Which Test Should You Run?</h2>
          <p style={{ ...BODY, maxWidth: '720px' }}>
            Pick your goal and go straight to the tool that answers it. You can always run the others afterward to fill in the full picture of your setup.
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '420px' }}>
              <thead>
                <tr>{['Your Goal', 'Tool to Use'].map(h => <th key={h} style={TH}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {WHICH_TEST.map((row, i) => (
                  <tr key={row.goal} style={{ backgroundColor: i % 2 === 0 ? 'var(--bg-primary)' : 'var(--bg-card)' }}>
                    <td style={TD}>{row.goal}</td>
                    <td style={{ ...TD, fontWeight: 600 }}>
                      <Link href={row.href} style={{ color: 'var(--accent)' }}>{row.tool}</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
    </>
  )
}
