import type { CSSProperties } from 'react'

const BOX: CSSProperties = {
  backgroundColor: 'var(--bg-card)',
  border: '1px solid var(--border-color)',
  borderLeft: '3px solid var(--accent)',
  borderRadius: '0.625rem',
  padding: '1rem 1.25rem',
}

const LABEL: CSSProperties = {
  color: 'var(--accent)',
  fontSize: '0.75rem',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
  margin: '0 0 0.375rem',
}

const TEXT: CSSProperties = {
  color: 'var(--text-secondary)',
  fontSize: '0.9375rem',
  lineHeight: 1.7,
  margin: 0,
}

// Highlighted "Quick answer" box that directly answers the page's main question.
// Used under the H1 on tool pages and blog posts for answer-engine visibility.
export default function QuickAnswer({ children }: { children: React.ReactNode }) {
  return (
    <div style={BOX}>
      <p style={LABEL}>Quick answer</p>
      <p style={TEXT}>{children}</p>
    </div>
  )
}
