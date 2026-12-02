'use client'

import { useState } from 'react'

interface FaqItem {
  question: string
  answer: string
}

interface FAQAccordionProps {
  items: FaqItem[]
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '800px' }}>
      {items.map((item, i) => (
        <div
          key={i}
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: '0.625rem',
            overflow: 'hidden',
          }}
        >
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            aria-expanded={openIndex === i}
            style={{
              width: '100%',
              textAlign: 'left',
              padding: '1rem 1.25rem',
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <h3 style={{ color: 'var(--text-primary)', fontSize: '0.9375rem', fontWeight: 600, lineHeight: 1.4, margin: 0 }}>
              {item.question}
            </h3>
            <span
              style={{
                color: 'var(--accent)',
                fontSize: '1.375rem',
                fontWeight: 300,
                flexShrink: 0,
                lineHeight: 1,
                display: 'inline-block',
                transition: 'transform 0.2s ease',
                transform: openIndex === i ? 'rotate(45deg)' : 'rotate(0deg)',
              }}
            >
              +
            </span>
          </button>
          {/* Answers stay in the DOM so page content always matches the FAQ
              structured data; visibility is toggled with CSS only. */}
          <div
            style={{
              display: openIndex === i ? 'block' : 'none',
              padding: '0 1.25rem 1.125rem',
              color: 'var(--text-secondary)',
              fontSize: '0.9375rem',
              lineHeight: 1.65,
            }}
          >
            {item.answer}
          </div>
        </div>
      ))}
    </div>
  )
}
