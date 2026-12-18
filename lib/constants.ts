import type { Tool } from './types'

export const SITE_CONFIG = {
  name: 'FPS Test',
  url: 'https://fpstest.pro',
  description: 'Free FPS & Gaming Performance Tests — no download, no signup.',
  twitterHandle: '@fpstestpro',
  ogImage: 'https://fpstest.pro/og-image.png',
  email: 'hello@fpstest.pro',
  // FPS Test Chrome extension on the Web Store. Change the ID here if it ever moves.
  chromeExtensionUrl:
    'https://chromewebstore.google.com/detail/cddobdpopdcfekelmgjnbdegmgkbfonn',
} as const

// ISO date each route was last meaningfully updated, used by app/sitemap.ts.
// Routes touched in the 2026-12-02 SEO pass carry that date; pages left
// untouched keep their earlier date. Blog posts use their own post.lastModified.
const UPDATED = '2026-12-02'
const LEGACY = '2026-05-26'
// Routes whose copy changed in the 2026-12-17 AdSense-fix pass (honesty and
// consistency edits on the homepage, UFO/reaction/input-lag tools, privacy).
const ADSENSE_FIX = '2026-12-17'
// Routes reworked in the growth-phase-2 UFO upgrade + CTR pass (same date as
// ADSENSE_FIX; a separate name keeps the reason clear).
const GROWTH_UFO = '2026-12-17'
// Routes reworked in the growth-phase-3 pass: refresh-rate rebuild (hz-detector),
// homepage/fps-test benchmark differentiation, frame-comparison presets.
const GROWTH_HZ_FPS = '2026-12-18'

export const ROUTE_LAST_MODIFIED: Record<string, string> = {
  '/': GROWTH_HZ_FPS,
  '/tools': GROWTH_UFO,
  '/blog': UPDATED,
  '/about': UPDATED,
  '/contact': UPDATED,
  '/privacy-policy': ADSENSE_FIX,
  '/terms-of-service': LEGACY,
  '/tools/fps-test': GROWTH_HZ_FPS,
  '/tools/ufo-test': GROWTH_UFO,
  '/tools/frame-comparison': GROWTH_HZ_FPS,
  '/tools/fps-reaction-test': ADSENSE_FIX,
  '/tools/hz-detector': GROWTH_HZ_FPS,
  '/tools/input-lag-test': ADSENSE_FIX,
}

export const TOOLS: Tool[] = [
  {
    id: 'fps-test',
    name: 'FPS Test',
    emoji: '',
    icon: 'Gauge',
    desc: 'Measure your real browser frame rate with live stats',
    category: 'fps',
    href: '/tools/fps-test',
  },
  {
    id: 'ufo-test',
    name: 'UFO Motion Test',
    emoji: '',
    icon: 'Monitor',
    desc: 'See the visual difference between 30, 60, 120 and 144 FPS',
    category: 'fps',
    href: '/tools/ufo-test',
  },
  {
    id: 'frame-comparison',
    name: 'Frame Comparison',
    emoji: '',
    icon: 'BarChart2',
    desc: 'Compare any two frame rates side by side',
    category: 'fps',
    href: '/tools/frame-comparison',
  },
  {
    id: 'fps-reaction-test',
    name: 'FPS Reaction Test',
    emoji: '',
    icon: 'Zap',
    desc: 'Test your gaming reflexes in milliseconds',
    category: 'fps',
    href: '/tools/fps-reaction-test',
  },
  {
    id: 'hz-detector',
    name: 'Monitor Hz Detector',
    emoji: '',
    icon: 'Tv',
    desc: 'Detect your actual monitor refresh rate in the browser',
    category: 'fps',
    href: '/tools/hz-detector',
  },
  {
    id: 'input-lag-test',
    name: 'Input Lag Test',
    emoji: '',
    icon: 'MousePointer',
    desc: 'Measure your browser response latency in milliseconds',
    category: 'fps',
    href: '/tools/input-lag-test',
  },
]
