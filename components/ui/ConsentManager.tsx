'use client'

import { useEffect, useRef, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Script from 'next/script'

type Consent = 'unknown' | 'granted' | 'denied'

const GA_ID = 'G-4S4NSDV1SL'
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

  // Flip Consent Mode to granted once the visitor has accepted. The denied
  // defaults are set in the root layout, so nothing Google-related sets a
  // cookie until this runs.
  useEffect(() => {
    if (consent === 'granted') {
      window.gtag?.('consent', 'update', GRANTED_SIGNALS)
    }
  }, [consent])

  // GA4 config sends the first page_view on load. App Router client-side
  // navigations do not reload the page, so send a page_view for each
  // subsequent route change (skipping the initial one to avoid a double count).
  useEffect(() => {
    if (consent !== 'granted') return
    if (!firstViewSkipped.current) {
      firstViewSkipped.current = true
      return
    }
    window.gtag?.('event', 'page_view', {
      page_path: pathname,
      page_location: window.location.href,
    })
  }, [pathname, consent])

  const decide = (value: 'granted' | 'denied') => {
    storeConsent(value)
  }

  return (
    <>
      {consent === 'granted' && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              window.gtag = window.gtag || function(){dataLayer.push(arguments);};
              gtag('js', new Date());
              gtag('config', '${GA_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {consent === 'unknown' && (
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
              We use Google cookies for analytics and, in future, ads. Nothing is stored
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
      )}
    </>
  )
}
