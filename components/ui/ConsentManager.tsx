'use client'

import { useEffect, useRef, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

type Consent = 'unknown' | 'granted' | 'denied'

const STORAGE_KEY = 'analytics-consent'

const GRANTED_SIGNALS = {
  ad_storage: 'granted',
  ad_user_data: 'granted',
  ad_personalization: 'granted',
  analytics_storage: 'granted',
} as const

// The stored consent choice is external state (localStorage), read through
// useSyncExternalStore so we derive it rather than setting state in an effect.
// decide() writes the value and notifies subscribers in the same tab.
const consentListeners = new Set<() => void>()

function subscribeConsent(onChange: () => void) {
  consentListeners.add(onChange)
  window.addEventListener('storage', onChange)
  return () => {
    consentListeners.delete(onChange)
    window.removeEventListener('storage', onChange)
  }
}

function readConsent(): Consent {
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored === 'granted' || stored === 'denied' ? stored : 'unknown'
}

const readConsentServer = (): Consent => 'unknown'

function storeConsent(value: 'granted' | 'denied') {
  localStorage.setItem(STORAGE_KEY, value)
  consentListeners.forEach(l => l())
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

const BTN_BASE: React.CSSProperties = {
  borderRadius: '0.375rem',
  padding: '0.5rem 1.125rem',
  fontSize: '0.8125rem',
  fontWeight: 600,
  cursor: 'pointer',
}

export default function ConsentManager() {
  const consent = useSyncExternalStore(subscribeConsent, readConsent, readConsentServer)
  const pathname = usePathname()
  const firstViewSkipped = useRef(false)

  // The GA tag (loaded in the root layout) runs cookieless until the visitor
  // accepts. On Accept, flip every Consent Mode signal to granted so Google
  // may set analytics and advertising cookies from then on.
  useEffect(() => {
    if (consent === 'granted') {
      window.gtag?.('consent', 'update', GRANTED_SIGNALS)
    }
  }, [consent])

  // GA4's config call sends exactly one initial page_view on load. App Router
  // client-side navigations do not reload the page, so send a page_view for
  // each subsequent route change (skipping the first run to avoid a double
  // count). This runs regardless of consent: under denied consent the hit is a
  // cookieless ping, which is the point of Consent Mode.
  useEffect(() => {
    if (!firstViewSkipped.current) {
      firstViewSkipped.current = true
      return
    }
    window.gtag?.('event', 'page_view', {
      page_path: pathname,
      page_location: window.location.href,
    })
  }, [pathname])

  const decide = (value: 'granted' | 'denied') => {
    storeConsent(value)
  }

  if (consent !== 'unknown') return null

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
          We use Google Analytics to measure which tools are useful, and Google ads in future.
          Until you accept, this runs without cookies. All test results stay in your browser
          either way. See our{' '}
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
