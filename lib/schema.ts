import { SITE_CONFIG } from './constants'

// Stable @id values so other schema blocks can reference these entities by @id
// instead of repeating them. Keep these in sync with the graph in app/layout.tsx.
export const ORGANIZATION_ID = 'https://fpstest.pro/#organization'
export const AUTHOR_ID = 'https://fpstest.pro/#abdul-shakoor'

export const ORGANIZATION = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  logo: 'https://fpstest.pro/favicon-512x512.png',
  description: 'Free browser-based FPS and gaming performance tools. No download, no signup.',
  email: SITE_CONFIG.email,
  founder: { '@id': AUTHOR_ID },
  sameAs: [SITE_CONFIG.chromeExtensionUrl],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    url: 'https://fpstest.pro/contact',
    email: SITE_CONFIG.email,
  },
}

export const AUTHOR = {
  '@type': 'Person',
  '@id': AUTHOR_ID,
  name: 'Abdul Shakoor',
  url: 'https://fpstest.pro/about',
  jobTitle: 'Web Developer',
  worksFor: { '@id': ORGANIZATION_ID },
  knowsAbout: [
    'frame rate',
    'monitor refresh rate',
    'input lag',
    'PC gaming performance',
    'web development',
  ],
}

// Site-wide @graph block output once in the root layout so Organization and
// Person appear on every page and can be referenced by @id elsewhere.
export const SITE_GRAPH = {
  '@context': 'https://schema.org',
  '@graph': [ORGANIZATION, AUTHOR],
}

// Article author reference used in blog post Article schema.
export const ARTICLE_AUTHOR = {
  '@type': 'Person',
  '@id': AUTHOR_ID,
  name: 'Abdul Shakoor',
  url: 'https://fpstest.pro/about',
}

export interface HowToStepInput {
  name: string
  text: string
}

// Shared builder for HowTo JSON-LD. Tool pages and the homepage pass plain step
// strings mapped to { name, text }; blog posts pass their { name, text } steps.
export function buildHowToSchema(name: string, steps: HowToStepInput[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    step: steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  }
}

export interface WebApplicationInput {
  name: string
  url: string
  description: string
}

// Shared builder for the WebApplication schema on each tool page, so the object
// is not copied six times.
export function buildWebApplicationSchema({ name, url, description }: WebApplicationInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    url,
    description,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript and a modern browser',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@id': ORGANIZATION_ID },
  }
}
