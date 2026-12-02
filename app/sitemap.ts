import type { MetadataRoute } from 'next'
import { TOOLS, ROUTE_LAST_MODIFIED } from '@/lib/constants'
import { BLOG_POSTS } from '@/lib/blog-posts/index'

const BASE_URL = 'https://fpstest.pro'

function lastModifiedFor(path: string): Date {
  return new Date(ROUTE_LAST_MODIFIED[path] ?? '2026-05-26')
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: lastModifiedFor('/'),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/tools`,
      lastModified: lastModifiedFor('/tools'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: lastModifiedFor('/blog'),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: lastModifiedFor('/about'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: lastModifiedFor('/contact'),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: lastModifiedFor('/privacy-policy'),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/terms-of-service`,
      lastModified: lastModifiedFor('/terms-of-service'),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ]

  const toolRoutes: MetadataRoute.Sitemap = TOOLS.map(tool => ({
    url: `${BASE_URL}/tools/${tool.id}`,
    lastModified: lastModifiedFor(`/tools/${tool.id}`),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map(post => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.lastModified),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
    images: [`${BASE_URL}${post.heroImage}`],
  }))

  return [...staticRoutes, ...toolRoutes, ...blogRoutes]
}
