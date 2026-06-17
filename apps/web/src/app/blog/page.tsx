import type { Metadata } from 'next'
import { BlogPage } from '@/features/blog/BlogPage'
import { localBlogFallback } from '@/features/blog/localBlogFallback'
import { getPublishedArticles } from '@/lib/strapi/queries'

export const metadata: Metadata = {
  title: 'Блог',
  description: 'Экспертные материалы, статьи и база знаний компании Авенир.',
  alternates: {
    canonical: '/blog',
  },
}

export const dynamic = 'force-dynamic'

export default async function Page() {
  const fallback = process.env.AVENIR_ENABLE_BLOG_FALLBACK === 'true'
    ? localBlogFallback
    : undefined
  const articles = await getPublishedArticles(fallback ? { fallback } : undefined)

  return <BlogPage articles={articles} />
}
