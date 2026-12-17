import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === 'development'

// 'unsafe-inline' is required for Next.js inline bootstrapping scripts and the
// JSON-LD blocks. Third-party allowances cover Google Analytics and Google
// AdSense. AdSense needs its loader/fill scripts (pagead2), ad creative images
// (pagead2, googleads, tpc), measurement beacons (pagead2, googleads) and ad
// iframes (googleads, tpc, pagead2); extend deliberately if another partner
// is ever added.
const cspHeader = {
  key: 'Content-Security-Policy',
  value: [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://pagead2.googlesyndication.com",
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    "img-src 'self' data: https://www.googletagmanager.com https://*.google-analytics.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://tpc.googlesyndication.com",
    "connect-src 'self' https://api.web3forms.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://stats.g.doubleclick.net https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net",
    "frame-src https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://pagead2.googlesyndication.com",
    "worker-src 'self'",
    "frame-ancestors 'none'",
  ].join('; '),
}

const baseHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

const securityHeaders = isDev ? baseHeaders : [...baseHeaders, cspHeader]

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.fpstest.pro' }],
        destination: 'https://fpstest.pro/:path*',
        permanent: true,
      },
      {
        // The UFO blog guide was merged into the tool page (growth-dec).
        source: '/blog/ufo-fps-test',
        destination: '/tools/ufo-test',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },
};

export default nextConfig;
