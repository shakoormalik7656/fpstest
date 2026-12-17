import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import FPSReactionTest from '@/components/tools/FPSReactionTest'
import RelatedTools from '@/components/ui/RelatedTools'
import QuickAnswer from '@/components/ui/QuickAnswer'
import ToolStage from '@/components/ui/ToolStage'
import { buildWebApplicationSchema, buildHowToSchema } from '@/lib/schema'

const HOW_TO_STEPS = [
  'Click Start Test',
  'Wait for the screen to turn green',
  'Click as fast as you can when it changes',
  'Complete all 5 rounds',
  'See your average reaction time and rating',
]

const HOWTO_SCHEMA = buildHowToSchema(
  'How to Take the FPS Reaction Test',
  HOW_TO_STEPS.map(s => ({ name: s, text: s })),
)

const META_TITLE = 'FPS Reaction Test: How Fast Are Your Reflexes?'
const META_DESC =
  'Free FPS reaction test. Measure your gaming reaction time in milliseconds. See if your reflexes are fast enough for competitive FPS games.'
const CANONICAL = 'https://fpstest.pro/tools/fps-reaction-test'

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
  name: 'FPS Reaction Test',
  url: CANONICAL,
  description: META_DESC,
})

const FAQ_ITEMS = [
  {
    question: 'What is a good reaction time for FPS games?',
    answer:
      'Under 200 ms is good for competitive FPS games, and 150 to 200 ms is a solid competitive range. Only the fastest pros dip under 150 ms, which is rare. The average person lands around 250 to 300 ms. These are rough guides, and the number you measure here also includes your display and input delay.',
  },
  {
    question: 'Can I improve my reaction time?',
    answer:
      'Yes. Regular practice, proper sleep, hydration, and reducing caffeine crashes all help. Most improvement comes in the first few weeks of regular testing and training.',
  },
  {
    question: 'Does FPS affect reaction time in games?',
    answer:
      'Yes. Higher FPS means your game shows you updated frames more frequently, which reduces the time between an event happening and you seeing it on screen. This is why competitive players use 144Hz and 240Hz monitors.',
  },
  {
    question: 'What is the average human reaction time?',
    answer:
      'The average human visual reaction time is around 250 to 300 milliseconds. Competitive players often reach 150 to 200 ms, and only the fastest pros dip under 150 ms, which is rare and considered elite. Treat these as rough guides, since the number you measure here also includes your display and input delay.',
  },
  {
    question: 'Does a 144Hz or 240Hz monitor really make me react faster?',
    answer:
      'It helps at the margins. A higher refresh rate shows you new frames sooner, cutting up to 10 ms of delay compared to 60Hz. That does not speed up your nervous system, but it means you see the enemy earlier, so your total time to respond drops.',
  },
  {
    question: 'Why is my reaction time slower on some days?',
    answer:
      'Reaction time swings with sleep, focus, hydration, caffeine timing, and how warmed up you are. Being tired or cold can add 20 to 50 ms. Test a few rounds and use your best average rather than a single cold attempt.',
  },
  {
    question: 'Is this the same as a generic reaction time test?',
    answer:
      'It uses the same core idea, clicking the moment the screen changes, but it is built for FPS gaming. The benchmarks, tiers, and tips here are framed for shooters, and the page explains how your monitor refresh rate and frame rate add delay on top of your own reaction time.',
  },
  {
    question: 'Can I use this to warm up before ranked?',
    answer:
      'Yes. Many players run a handful of reaction reps before queueing, the same way you would stretch before sport. Do 20 to 30 clicks, take your best average, and treat a slow cold score as normal rather than your real level.',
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
    { '@type': 'ListItem', position: 3, name: 'FPS Reaction Test', item: 'https://fpstest.pro/tools/fps-reaction-test' },
  ],
}

// One canonical set of reaction-time bands used everywhere on this page (quick
// answer, both tables, prose and FAQ) so the numbers never contradict. These
// are rough guides, not precise percentiles. The number you measure here also
// includes your display and input delay, so it reads a little higher than a
// pure nerve-to-click reaction.
const REACTION_BANDS = [
  { range: 'Under 150 ms', rating: 'Elite',         meaning: 'Pro esports level, very rare' },
  { range: '150-200 ms',   rating: 'Competitive',   meaning: 'Fast enough for ranked FPS play' },
  { range: '200-250 ms',   rating: 'Above average', meaning: 'Solid for casual FPS' },
  { range: '250-300 ms',   rating: 'Average',       meaning: 'Typical human range' },
  { range: 'Over 300 ms',  rating: 'Below average', meaning: 'Train and retest when rested' },
]

const HZ_DELAY = [
  { hz: '60Hz',  frameTime: '16.7ms', note: 'Up to 16.7ms before a new frame shows' },
  { hz: '144Hz', frameTime: '6.9ms',  note: 'Less than half the delay of 60Hz' },
  { hz: '240Hz', frameTime: '4.2ms',  note: 'Favored by pro players for the edge' },
]

const IMPROVE_TIPS = [
  'Warm up with 20 to 30 reps before you play, the same way you would stretch before sport.',
  'Sleep 7 to 9 hours; tired reflexes are slower and less consistent.',
  'Raise your frame rate and refresh rate so new information reaches your eyes sooner.',
  'Lower your display and system input lag with a wired mouse and game mode on.',
  'Keep your eyes near the center of the screen where your reaction is fastest.',
  'Stay hydrated and avoid heavy meals right before a session.',
  'Practice a little every day; most gains come in the first few weeks of regular testing.',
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

export default function FPSReactionTestPage() {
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
              FPS Reaction Test
            </h1>
            <p style={{ ...BODY, fontSize: '1rem', margin: 0 }}>
              Test your gaming reflexes. Click when the screen turns green. Five rounds, average result in milliseconds.
            </p>
          </div>
          <ToolStage>
            <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '0.75rem', overflow: 'hidden' }}>
              <FPSReactionTest />
            </div>
          </ToolStage>
          <div style={{ ...WRAP, marginTop: '1.5rem' }}>
            <QuickAnswer>
              How fast are your reflexes? This FPS reaction test measures your visual reaction time in milliseconds across five rounds. Click the moment the screen turns green, and you get an average score. As a rough guide, most people land around 250 to 300 ms, competitive players come in under 200 ms, and only the fastest pros dip under 150 ms. The number you see here also includes your display and input delay, so it reads a little higher than a pure reaction time.
            </QuickAnswer>
          </div>
        </section>

        {/* What is it */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>What Is the FPS Reaction Test?</h2>
            <p style={BODY}>
              The FPS reaction test measures how quickly you respond to a visual stimulus, simulating the moment you spot an enemy in a first-person shooter. It runs five rounds and gives you an average reaction time in milliseconds. The lower your score, the faster your reflexes.
            </p>
          </div>
        </section>

        {/* How to use */}
        <section style={{ ...SEC, backgroundColor: 'var(--bg-secondary)' }}>
          <div style={WRAP}>
            <h2 style={H2}>How to Take the FPS Reaction Test</h2>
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

        {/* Benchmarks table */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>FPS Reaction Time Benchmarks</h2>
            <div style={{ overflowX: 'auto', marginBottom: '2rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '380px' }}>
                <thead>
                  <tr>{['Reaction Time', 'Rating', 'Level'].map(h => <th key={h} style={TH}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {REACTION_BANDS.map((row, i) => (
                    <tr key={row.range} style={{ backgroundColor: i % 2 === 0 ? 'var(--bg-primary)' : 'var(--bg-card)' }}>
                      <td style={TD_A}>{row.range}</td>
                      <td style={{ ...TD, color: 'var(--text-primary)', fontWeight: 600 }}>{row.rating}</td>
                      <td style={TD}>{row.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 style={H3}>Does Higher FPS Improve Reaction Time?</h3>
            <p style={{ ...BODY, maxWidth: '720px' }}>
              Higher FPS reduces the time between your input and the visual feedback on screen. At 60 FPS the maximum frame delay is 16.7ms. At 144 FPS it drops to 6.9ms. This means you can physically react faster because the game shows you updated information more often. Pro players use 240Hz monitors to minimize this delay to 4.2ms.
            </p>
          </div>
        </section>

        {/* What is a good reaction time */}
        <section style={{ ...SEC, backgroundColor: 'var(--bg-secondary)' }}>
          <div style={WRAP}>
            <h2 style={H2}>What Is a Good Reaction Time for FPS Games?</h2>
            <p style={{ ...BODY, maxWidth: '720px', marginBottom: '1.5rem' }}>
              Typical human visual reaction time is around 250 to 300 milliseconds, the time it takes to see a change and click. In FPS games a good reaction time is anything under 200 ms, and a competitive one sits between 150 and 200 ms. Scores under 150 ms are elite and rare. These are rough guides, not exact cutoffs, and the number you measure here also includes your display and input delay, so it reads a little higher than a pure reaction time. Where you land depends on sleep, focus, and how warmed up you are, so test a few times and use your best average rather than a single round.
            </p>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '380px' }}>
                <thead>
                  <tr>{['Tier', 'Reaction Time', 'What It Means'].map(h => <th key={h} style={TH}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {REACTION_BANDS.map((row, i) => (
                    <tr key={row.rating} style={{ backgroundColor: i % 2 === 0 ? 'var(--bg-primary)' : 'var(--bg-card)' }}>
                      <td style={{ ...TD, color: 'var(--text-primary)', fontWeight: 600 }}>{row.rating}</td>
                      <td style={TD_A}>{row.range}</td>
                      <td style={TD}>{row.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* How Hz and FPS affect reaction time */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>How Monitor Hz and FPS Affect Your Reaction Time</h2>
            <p style={{ ...BODY, maxWidth: '720px', marginBottom: '1.5rem' }}>
              Your reflexes are only part of the chain. Before you can react, the game has to draw the new frame and your monitor has to show it. The higher your frame rate and refresh rate, the sooner that frame reaches your eyes. At 60Hz a new frame can take up to 16.7 ms to appear. At 144Hz that drops to 6.9 ms, and at 240Hz to 4.2 ms. On its own each delay looks tiny, but it adds on top of your own reaction time and the delay stacks across every shot in a match, which is why pros chase high refresh rates.
            </p>
            <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', minWidth: '380px' }}>
                <thead>
                  <tr>{['Refresh Rate', 'Frame Time', 'Added Delay'].map(h => <th key={h} style={TH}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {HZ_DELAY.map((row, i) => (
                    <tr key={row.hz} style={{ backgroundColor: i % 2 === 0 ? 'var(--bg-primary)' : 'var(--bg-card)' }}>
                      <td style={TD_A}>{row.hz}</td>
                      <td style={{ ...TD, color: 'var(--text-primary)', fontWeight: 600 }}>{row.frameTime}</td>
                      <td style={TD}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ ...BODY, maxWidth: '720px' }}>
              Check what your screen actually runs at with the <Link href="/tools/hz-detector" style={{ color: 'var(--accent)' }}>monitor Hz detector</Link>, and measure the rendering delay on your setup with the <Link href="/tools/input-lag-test" style={{ color: 'var(--accent)' }}>input lag test</Link>.
            </p>
          </div>
        </section>

        {/* How to improve */}
        <section style={{ ...SEC, backgroundColor: 'var(--bg-secondary)' }}>
          <div style={WRAP}>
            <h2 style={H2}>How to Improve Your Reaction Time</h2>
            <p style={{ ...BODY, maxWidth: '720px', marginBottom: '1.5rem' }}>
              You cannot change your raw nervous system by much, but you can remove the things slowing you down and train for consistency. Work through these in order.
            </p>
            <ol style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.625rem', maxWidth: '720px' }}>
              {IMPROVE_TIPS.map(tip => (
                <li key={tip} style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', lineHeight: 1.6, paddingLeft: '0.25rem' }}>
                  {tip}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Why FPS reaction time is its own thing */}
        <section style={SEC}>
          <div style={WRAP}>
            <h2 style={H2}>Why FPS Reaction Time Is Its Own Thing</h2>
            <p style={{ ...BODY, maxWidth: '720px' }}>
              A plain reaction test just measures how fast you can click when a color changes. That is a useful baseline, but it is not the full picture for shooters. In an FPS your reaction is the last link in a chain: the server sends an update, your GPU draws the frame, your monitor shows it, and only then do your eyes and hand respond. That is why this test is framed around FPS games. A fast raw reaction still gets wasted if your frame rate is low or your monitor is slow, because the enemy appears on your screen later than on a 144Hz or 240Hz setup. Train the click speed here, then remove the delays around it: raise your frame rate, confirm your real refresh rate with the <Link href="/tools/ufo-test" style={{ color: 'var(--accent)' }}>UFO test</Link>, and dial in your settings with our guide to <Link href="/blog/good-fps-for-valorant" style={{ color: 'var(--accent)' }}>a good FPS for Valorant</Link>.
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

        <RelatedTools toolIds={['fps-test', 'hz-detector', 'ufo-test']} />
      </div>
    </>
  )
}
