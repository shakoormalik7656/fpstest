import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import FAQAccordion from '@/components/ui/FAQAccordion'
import RelatedTools from '@/components/ui/RelatedTools'
import QuickAnswer from '@/components/ui/QuickAnswer'
import { getBlogPost, BLOG_POSTS } from '@/lib/blog-posts/index'
import { ARTICLE_AUTHOR, ORGANIZATION_ID, buildHowToSchema } from '@/lib/schema'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return BLOG_POSTS.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `https://fpstest.pro/blog/${post.slug}` },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: `https://fpstest.pro/blog/${post.slug}`,
      type: 'article',
      siteName: 'FPS Test',
      publishedTime: post.publishedAt,
      modifiedTime: post.lastModified,
      authors: ['Abdul Shakoor'],
      images: [
        {
          url: `https://fpstest.pro${post.heroImage}`,
          width: 1920,
          height: 1080,
          alt: post.heroAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle,
      description: post.metaDescription,
      images: [`https://fpstest.pro${post.heroImage}`],
    },
  }
}

const WRAP: CSSProperties = { maxWidth: '860px', margin: '0 auto', padding: '0 1.25rem' }

const H2_S: CSSProperties = {
  color: 'var(--text-primary)',
  fontSize: 'clamp(1.25rem, 2.5vw, 1.625rem)',
  fontWeight: 700,
  letterSpacing: '-0.02em',
  margin: '0 0 1rem',
}

const H3_S: CSSProperties = {
  color: 'var(--accent)',
  fontSize: '1.0625rem',
  fontWeight: 600,
  margin: '1.5rem 0 0.625rem',
}

const BODY_S: CSSProperties = {
  color: 'var(--text-secondary)',
  lineHeight: 1.75,
  fontSize: '0.9375rem',
  margin: '0 0 0.875rem',
}

// Renders inline markdown-style links in body copy: [label](/internal) uses a
// Next Link, [label](https://external) opens in a new tab with rel="noopener".
// Plain text passes through untouched.
function renderRichText(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = []
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g
  let lastIndex = 0
  let i = 0
  let match: RegExpExecArray | null
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index))
    const [, label, href] = match
    if (href.startsWith('/')) {
      parts.push(
        <Link key={i} href={href} style={{ color: 'var(--accent)' }}>
          {label}
        </Link>,
      )
    } else {
      parts.push(
        <a key={i} href={href} target="_blank" rel="noopener" style={{ color: 'var(--accent)' }}>
          {label}
        </a>,
      )
    }
    lastIndex = regex.lastIndex
    i++
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex))
  return parts
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://fpstest.pro' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://fpstest.pro/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: `https://fpstest.pro/blog/${post.slug}` },
    ],
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    image: `https://fpstest.pro${post.heroImage}`,
    datePublished: post.publishedAt,
    dateModified: post.lastModified,
    author: ARTICLE_AUTHOR,
    publisher: { '@id': ORGANIZATION_ID },
  }

  const formattedModified = new Date(post.lastModified).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const howToSchema =
    post.steps && post.steps.length > 0 ? buildHowToSchema(post.title, post.steps) : null

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {howToSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
        />
      )}

      <article style={{ backgroundColor: 'var(--bg-primary)' }}>
        {/* Hero image */}
        <div style={{ position: 'relative', width: '100%', height: '400px', overflow: 'hidden' }}>
          <Image
            src={post.heroImage}
            alt={post.heroAlt}
            fill
            style={{ objectFit: 'cover', objectPosition: 'center' }}
            priority
            sizes="100vw"
          />
        </div>

        {/* Post header */}
        <div
          style={{
            maxWidth: '860px',
            margin: '0 auto',
            padding: '2.5rem 1.25rem 0',
          }}
        >
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8125rem', margin: '0 0 0.75rem' }}>
            {new Date(post.publishedAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
          <h1
            style={{
              color: 'var(--text-primary)',
              fontSize: 'clamp(1.875rem, 4vw, 2.75rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.2,
              margin: '0 0 1rem',
            }}
          >
            {post.title}
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8125rem', margin: '0 0 2rem' }}>
            By{' '}
            <Link href="/about" style={{ color: 'var(--accent)', textDecoration: 'none' }}>
              Abdul Shakoor
            </Link>
            {' '}· Updated {formattedModified}
          </p>
          {post.quickAnswer && (
            <div style={{ margin: '0 0 1.75rem' }}>
              <QuickAnswer>{post.quickAnswer}</QuickAnswer>
            </div>
          )}
          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '1.0625rem',
              lineHeight: 1.7,
              margin: '0 0 2.5rem',
              borderBottom: '1px solid var(--border-color)',
              paddingBottom: '2.5rem',
            }}
          >
            {post.excerpt}
          </p>
        </div>

        {/* Body sections */}
        {post.sections.map((section, i) => (
          <section
            key={i}
            style={{ padding: '2.5rem 0', borderBottom: '1px solid var(--border-color)' }}
          >
            <div style={WRAP}>
              <h2 style={H2_S}>{section.heading}</h2>
              <p style={BODY_S}>{renderRichText(section.content)}</p>

              {section.image && (
                <figure style={{ margin: '1.5rem 0 0.5rem' }}>
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: '16 / 9',
                      borderRadius: '0.625rem',
                      overflow: 'hidden',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <Image
                      src={section.image.src}
                      alt={section.image.alt}
                      fill
                      style={{ objectFit: 'cover' }}
                      sizes="(max-width: 860px) 100vw, 860px"
                    />
                  </div>
                  {section.image.caption && (
                    <figcaption
                      style={{
                        color: 'var(--text-muted)',
                        fontSize: '0.8125rem',
                        textAlign: 'center',
                        margin: '0.625rem 0 0',
                      }}
                    >
                      {section.image.caption}
                    </figcaption>
                  )}
                </figure>
              )}

              {section.subSections?.map((sub, j) => (
                <div key={j}>
                  <h3 style={H3_S}>{sub.heading}</h3>
                  <p style={BODY_S}>{renderRichText(sub.content)}</p>
                </div>
              ))}

              {section.table && (
                <div style={{ overflowX: 'auto', marginTop: '1.5rem' }}>
                  <table
                    style={{
                      width: '100%',
                      borderCollapse: 'collapse',
                      fontSize: '0.9rem',
                      minWidth: '480px',
                    }}
                  >
                    <thead>
                      <tr style={{ backgroundColor: 'var(--bg-card)' }}>
                        {section.table.headers.map(h => (
                          <th
                            key={h}
                            style={{
                              color: 'var(--accent)',
                              fontWeight: 600,
                              padding: '0.875rem 1rem',
                              textAlign: 'left',
                              borderBottom: '1px solid var(--border-color)',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, ri) => (
                        <tr
                          key={ri}
                          style={{
                            backgroundColor:
                              ri % 2 === 0 ? 'var(--bg-primary)' : 'var(--bg-card)',
                          }}
                        >
                          {row.map((cell, ci) => (
                            <td
                              key={ci}
                              style={{
                                color: ci === 0 ? 'var(--accent)' : 'var(--text-secondary)',
                                fontWeight: ci === 0 ? 600 : 400,
                                padding: '0.75rem 1rem',
                                borderBottom: '1px solid var(--border-color)',
                              }}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        ))}

        {/* Step by step */}
        {post.steps && post.steps.length > 0 && (
          <section style={{ padding: '2.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
            <div style={WRAP}>
              <h2 style={H2_S}>Step by Step: {post.title}</h2>
              <ol style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                {post.steps.map((step, i) => (
                  <li key={i} style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.9375rem', paddingLeft: '0.25rem' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>{step.name}.</strong> {step.text}
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* FAQ section */}
        <section
          style={{
            padding: '3rem 0',
            borderBottom:
              post.relatedToolIds && post.relatedToolIds.length > 0
                ? '1px solid var(--border-color)'
                : 'none',
          }}
        >
          <div style={WRAP}>
            <h2 style={{ ...H2_S, margin: '0 0 1.5rem' }}>Frequently Asked Questions</h2>
            <FAQAccordion items={post.faqs} />
          </div>
        </section>

        {/* Related Tools */}
        {post.relatedToolIds && post.relatedToolIds.length > 0 && (
          <RelatedTools toolIds={post.relatedToolIds} />
        )}
      </article>
    </>
  )
}
