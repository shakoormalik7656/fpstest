'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { Sun, Moon } from 'lucide-react'

// Theme is stored in localStorage under 'theme'. Dark is the default unless the
// value is explicitly 'light'. We read it through useSyncExternalStore so the
// component derives state from the store instead of setting state in an effect.
const listeners = new Set<() => void>()

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  window.addEventListener('storage', onChange)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener('storage', onChange)
  }
}

const getSnapshot = () => localStorage.getItem('theme') !== 'light'
const getServerSnapshot = () => true

function setTheme(dark: boolean) {
  localStorage.setItem('theme', dark ? 'dark' : 'light')
  listeners.forEach(l => l())
}

export default function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  // Sync the <html> class with the current theme (an external system).
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  return (
    <button
      onClick={() => setTheme(!isDark)}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      style={{
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: '0.375rem',
        color: 'var(--text-muted)',
        display: 'flex',
        alignItems: 'center',
        borderRadius: '0.375rem',
        transition: 'color 0.15s',
      }}
      onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
      onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}
