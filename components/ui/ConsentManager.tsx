'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Script from 'next/script'

type Consent = 'unknown' | 'granted' | 'denied'

const GA_ID = 'G-4S4NSDV1SL'
const STORAGE_KEY = 'analytics-consent'

const BTN_BASE: React.CSSProperties = {
  borderRadius: '0.375rem',
  padding: '0.5rem 1.125rem',
  fontSize: '0.8125rem',
  fontWeight: 600,
  cursor: 'pointer',
}

export default function ConsentManager() {
  const [consent, setConsent] = useState<Consent | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    setConsent(stored === 'granted' || stored === 'denied' ? stored : 'unknown')
  }, [])

  const decide = (value: 'granted' | 'denied') => {
    localStorage.setItem(STORAGE_KEY, value)
    setConsent(value)
  }

  if (consent === null || consent === 'denied') return null

  if (consent === 'granted') {
    return (
      <>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}', { anonymize_ip: true });
          `}
        </Script>
      </>
    )
  }

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: 'var(--bg-card)',
        borderTop: '1px solid var(--border-color)',
        padding: '0.875rem 1.25rem',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem', lineHeight: 1.6, margin: 0, maxWidth: '640px' }}>
          We use Google Analytics cookies to understand which tools are useful. Nothing runs
          unless you agree. All test results stay in your browser either way. See our{' '}
          <Link href="/privacy-policy" style={{ color: 'var(--accent)' }}>privacy policy</Link>.
        </p>
        <div style={{ display: 'flex', gap: '0.625rem', flexShrink: 0 }}>
          <button
            onClick={() => decide('denied')}
            style={{
              ...BTN_BASE,
              backgroundColor: 'transparent',
              border: '1px solid var(--border-color)',
              color: 'var(--text-secondary)',
            }}
          >
            Decline
          </button>
          <button
            onClick={() => decide('granted')}
            style={{
              ...BTN_BASE,
              backgroundColor: 'var(--accent)',
              border: 'none',
              color: 'var(--bg-primary)',
            }}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}
