import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/constants'
import { AUTHOR_ID } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'About FPS Test — Free Browser Gaming Performance Tools',
  description:
    'FPS Test is a set of free browser gaming performance tools built by Abdul Shakoor. No download, no signup. Learn who runs the site and how the tests work.',
  alternates: { canonical: 'https://fpstest.pro/about' },
  openGraph: {
    title: 'About FPS Test — Free Browser Gaming Performance Tools',
    description:
      'FPS Test is a set of free browser gaming performance tools built by Abdul Shakoor. No download, no signup. Learn who runs the site and how the tests work.',
    url: 'https://fpstest.pro/about',
    type: 'website',
    siteName: 'FPS Test',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'FPS Test - Free Online FPS Tester' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About FPS Test — Free Browser Gaming Performance Tools',
    description:
      'FPS Test is a set of free browser gaming performance tools built by Abdul Shakoor. No download, no signup. Learn who runs the site and how the tests work.',
  },
}

const TOOLS = [
  { name: 'FPS Meter',              href: '/tools/fps-test',         desc: 'Measure your real browser frame rate with live stats.' },
  { name: 'UFO Motion Test',        href: '/tools/ufo-test',         desc: 'See how much smoother high FPS looks at 30, 60, 120, and 144 FPS side by side.' },
  { name: 'Frame Rate Comparison',  href: '/tools/frame-comparison', desc: 'Compare any two frame rates side by side in real time.' },
  { name: 'FPS Reaction Test',      href: '/tools/fps-reaction-test',desc: 'Test your gaming reaction time in milliseconds.' },
  { name: 'Monitor Hz Detector',    href: '/tools/hz-detector',      desc: 'Check your actual screen refresh rate instantly.' },
  { name: 'Input Lag Test',         href: '/tools/input-lag-test',   desc: 'Measure your browser response latency in milliseconds.' },
]

const ABOUT_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About FPS Test',
  url: 'https://fpstest.pro/about',
  mainEntity: { '@id': AUTHOR_ID },
}

const WRAP: CSSProperties  = { maxWidth: '720px', margin: '0 auto', padding: '3rem 1.25rem' }
const H1:   CSSProperties  = { color: 'var(--text-primary)', fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 800, letterSpacing: '-0.03em', margin: '0 0 2rem' }
const H2:   CSSProperties  = { color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: 700, margin: '2rem 0 0.75rem' }
const P:    CSSProperties  = { color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '0.9375rem', margin: '0 0 1rem' }

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ABOUT_SCHEMA) }} />
    <div style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div style={WRAP}>
        <h1 style={H1}>About FPS Test</h1>

        <h2 style={H2}>What Is FPS Test?</h2>
        <p style={P}>
          FPS Test is a free collection of six browser-based gaming performance tools. No download and no signup required. Every tool runs directly in your browser so you can check your frame rate, reaction time, monitor refresh rate, and input lag in seconds.
        </p>

        <h2 style={H2}>How Our Tools Measure</h2>
        <p style={P}>
          Every tool on this site measures what your browser renders, using standard web APIs like requestAnimationFrame. That means results reflect your browser and display working together, not a direct hardware benchmark of your GPU. We say so on every tool page, because a measurement site should be honest about what it can and cannot measure. All results are computed locally in your browser and never uploaded.
        </p>

        <h2 style={H2}>Our Tools</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
          {TOOLS.map(tool => (
            <div
              key={tool.href}
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: '0.625rem',
                padding: '1rem 1.25rem',
              }}
            >
              <Link href={tool.href} style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.9375rem', textDecoration: 'none' }}>
                {tool.name}
              </Link>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: '0.25rem 0 0' }}>{tool.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={H2}>Why We Built This</h2>
        <p style={P}>
          Gamers needed a fast, free way to check their FPS and monitor performance without downloading software. Most FPS counters make you install an app or hook into a game first. We wanted the opposite: open a tab, click a button, get real numbers. The goal was accurate browser FPS, 1% low, and frame time readings that you can trust, without anything to install.
        </p>

        <h2 style={H2}>Who Runs This Site</h2>
        <p style={P}>
          FPS Test is built and run by Abdul Shakoor, a freelance web developer and PC gamer from Pakistan, with over five years in video and web work. He is not affiliated with any monitor or GPU brand, and no vendor pays for placement in the content here.
        </p>
        <p style={P}>
          He built these tools because checking your frame rate should not require installing software. He wanted accurate browser FPS, 1% low, and frame time numbers that load in a browser and tell the truth about what they measure. Each test is checked against known behavior: frame counts come from requestAnimationFrame timing, and results are capped by your display refresh rate, so a 60Hz screen reads around 60 FPS and a 144Hz screen reads around 144 FPS. When a number cannot be measured cleanly in a browser, the tool says so instead of faking a figure.
        </p>

        <h2 style={H2}>Find FPS Test Elsewhere</h2>
        <p style={P}>
          Prefer a one-click FPS counter while you browse? Try the{' '}
          <a href={SITE_CONFIG.chromeExtensionUrl} target="_blank" rel="noopener" style={{ color: 'var(--accent)' }}>
            FPS Test Chrome extension
          </a>
          {' '}on the Chrome Web Store.
        </p>

        <h2 style={H2}>Contact Us</h2>
        <p style={P}>
          Questions, feedback, or a tool idea? Use the form at{' '}
          <Link href="/contact" style={{ color: 'var(--accent)' }}>fpstest.pro/contact</Link>
          {' '}or email{' '}
          <a href={`mailto:${SITE_CONFIG.email}`} style={{ color: 'var(--accent)' }}>{SITE_CONFIG.email}</a>.
        </p>
      </div>
    </div>
    </>
  )
}
