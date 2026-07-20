import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy — FPS Test',
  description:
    'Privacy policy for fpstest.pro. What we collect (consent-based analytics, contact form data), what stays in your browser, and your choices.',
  alternates: { canonical: 'https://fpstest.pro/privacy-policy' },
  openGraph: {
    title: 'Privacy Policy — FPS Test',
    description:
      'Privacy policy for fpstest.pro. What we collect (consent-based analytics, contact form data), what stays in your browser, and your choices.',
    url: 'https://fpstest.pro/privacy-policy',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'FPS Test - Free Online FPS Tester' }],
  },
}

const WRAP: CSSProperties = { maxWidth: '720px', margin: '0 auto', padding: '3rem 1.25rem' }
const H1:   CSSProperties = { color: 'var(--text-primary)', fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 800, letterSpacing: '-0.03em', margin: '0 0 0.5rem' }
const H2:   CSSProperties = { color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: 700, margin: '2rem 0 0.75rem' }
const P:    CSSProperties = { color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '0.9375rem', margin: '0 0 1rem' }
const LI:   CSSProperties = { color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '0.9375rem', margin: '0 0 0.5rem' }
const MUTED: CSSProperties = { color: 'var(--text-muted)', fontSize: '0.875rem', margin: '0 0 2rem' }

export default function PrivacyPolicyPage() {
  return (
    <div style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div style={WRAP}>
        <h1 style={H1}>Privacy Policy</h1>
        <p style={MUTED}>Last updated: July 2026</p>

        <h2 style={H2}>Overview</h2>
        <p style={P}>
          fpstest.pro provides free browser-based performance tests. There is no signup and no
          user accounts. This page explains exactly what data is and is not collected when you
          use the site.
        </p>

        <h2 style={H2}>Your Test Results Stay in Your Browser</h2>
        <p style={P}>
          All tools (FPS test, UFO test, Hz detector, reaction test, input lag test, frame
          comparison) run entirely in your browser using JavaScript. Your test results are
          computed and displayed locally and are never transmitted to our servers or to anyone
          else.
        </p>

        <h2 style={H2}>Analytics (Only With Your Consent)</h2>
        <p style={P}>
          We use Google Analytics 4 to understand which tools people find useful. Google
          Analytics does not run unless you click Accept on the consent banner. If you accept,
          Google Analytics sets cookies and collects data such as your IP address (anonymized),
          approximate location, browser and device type, and the pages you visit. This data is
          processed by Google under their{' '}
          <a href="https://policies.google.com/privacy" style={{ color: 'var(--accent)' }} rel="noopener noreferrer" target="_blank">
            privacy policy
          </a>
          . If you decline, no analytics scripts load and no analytics cookies are set. You can
          change your choice at any time by clearing this site&apos;s data in your browser
          settings.
        </p>

        <h2 style={H2}>Local Storage</h2>
        <p style={P}>
          We use your browser&apos;s localStorage for two things only: remembering your theme
          preference (dark or light mode) and remembering your analytics consent choice. This
          data stays on your device and is never transmitted anywhere.
        </p>

        <h2 style={H2}>Contact Form</h2>
        <p style={P}>
          If you use our contact form, we collect the name, email address, subject, and message
          you submit. This is sent to our inbox via Resend, a transactional email provider, so
          we can reply to you. We use this information only to respond to your message and do
          not add you to any mailing list. To limit abuse, our contact endpoint applies
          rate limiting based on your IP address; the IP is not stored beyond that.
        </p>

        <h2 style={H2}>Advertising</h2>
        <p style={P}>
          We do not currently serve ads. If we introduce advertising in the future (for example
          Google AdSense), we will update this policy first, disclose the ad partner, and — where
          required — ask for your consent before any advertising cookies are set.
        </p>

        <h2 style={H2}>What We Do Not Collect</h2>
        <ul style={{ paddingLeft: '1.25rem', margin: '0 0 1rem' }}>
          <li style={LI}>No accounts, passwords, or personal profiles</li>
          <li style={LI}>No test results or hardware benchmarks sent to our servers</li>
          <li style={LI}>No sale or sharing of personal data with third parties</li>
        </ul>

        <h2 style={H2}>Your Rights</h2>
        <p style={P}>
          Depending on where you live (for example under GDPR or CCPA), you may have the right
          to access, correct, or delete personal data we hold about you. Since the only personal
          data we hold is contact form emails, you can request deletion of your correspondence
          at any time via the contact form.
        </p>

        <h2 style={H2}>Contact</h2>
        <p style={P}>
          For privacy questions, reach us at{' '}
          <Link href="/contact" style={{ color: 'var(--accent)' }}>fpstest.pro/contact</Link>.
        </p>
      </div>
    </div>
  )
}
