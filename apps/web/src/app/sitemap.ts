import type { MetadataRoute } from 'next'

import { localBlogFallback } from '@/features/blog/localBlogFallback'
import { localCaseFallback } from '@/features/cases/localCaseFallback'
import { getArticleSitemapItems, getCaseSitemapItems } from '@/lib/strapi/queries'
import { absoluteUrl } from '@/lib/seo'

import type { SitemapItem } from '@/lib/strapi/queries'

const staticRoutes: MetadataRoute.Sitemap = [
  { url: absoluteUrl('/'), changeFrequency: 'weekly', priority: 1 },
  { url: absoluteUrl('/about'), changeFrequency: 'monthly', priority: 0.8 },
  { url: absoluteUrl('/services/commercial'), changeFrequency: 'monthly', priority: 0.8 },
  { url: absoluteUrl('/services/websites'), changeFrequency: 'monthly', priority: 0.8 },
  { url: absoluteUrl('/services/mobile'), changeFrequency: 'monthly', priority: 0.8 },
  { url: absoluteUrl('/services/vk-mini-apps'), changeFrequency: 'monthly', priority: 0.8 },
  { url: absoluteUrl('/team'), changeFrequency: 'monthly', priority: 0.6 },
  { url: absoluteUrl('/cases'), changeFrequency: 'weekly', priority: 0.9 },
  { url: absoluteUrl('/blog'), changeFrequency: 'weekly', priority: 0.9 },
  { url: absoluteUrl('/terms'), changeFrequency: 'yearly', priority: 0.2 },
  { url: absoluteUrl('/privacy'), changeFrequency: 'yearly', priority: 0.2 },
]

function isCasesFallbackEnabled() {
  return process.env.AVENIR_ENABLE_CASES_FALLBACK === 'true'
}

function isBlogFallbackEnabled() {
  return process.env.AVENIR_ENABLE_BLOG_FALLBACK === 'true'
}

function toDate(value?: string) {
  return value ? new Date(value) : undefined
}

function caseFallbackItems(): SitemapItem[] {
  return localCaseFallback.map((item) => ({
    slug: item.slug,
    updatedAt: item.date,
  }))
}

function articleFallbackItems(): SitemapItem[] {
  return localBlogFallback.map((item) => ({
    slug: item.slug,
    updatedAt: item.publishedAtDisplay ?? item.publishedAt,
  }))
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cases, articles] = await Promise.all([
    getCaseSitemapItems(isCasesFallbackEnabled() ? { fallback: caseFallbackItems() } : undefined),
    getArticleSitemapItems(isBlogFallbackEnabled() ? { fallback: articleFallbackItems() } : undefined),
  ])

  return [
    ...staticRoutes,
    ...cases.map((item) => ({
      url: absoluteUrl(`/cases/${item.slug}`),
      lastModified: toDate(item.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...articles.map((item) => ({
      url: absoluteUrl(`/blog/${item.slug}`),
      lastModified: toDate(item.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}

export const dynamic = 'force-dynamic'
