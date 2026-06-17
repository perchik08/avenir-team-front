import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

import { ArticlePage } from '@/features/blog/ArticlePage'
import {
  getLocalBlogDetailFallbackBySlug,
  localBlogDetailFallback,
} from '@/features/blog/localBlogFallback'
import { FALLBACK_BLOG_COVER } from '@/lib/media'
import {
  getArticleSlugs,
  getPreviewArticleBySlug,
  getPublishedArticleBySlug,
} from '@/lib/strapi/queries'

import type { ArticleDetail } from '@/types/article'

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>
}

function isBlogFallbackEnabled() {
  return process.env.AVENIR_ENABLE_BLOG_FALLBACK === 'true'
}

function shouldSkipBuildTimeCmsFetch() {
  return process.env.NODE_ENV === 'production'
    && !process.env.STRAPI_URL
    && !process.env.STRAPI_API_TOKEN
}

async function getArticleBySlug(slug: string, preview = false): Promise<ArticleDetail | null> {
  if (preview) {
    return getPreviewArticleBySlug(slug)
  }

  if (!isBlogFallbackEnabled()) {
    return getPublishedArticleBySlug(slug)
  }

  try {
    const article = await getPublishedArticleBySlug(slug)

    return article ?? null
  } catch {
    return getLocalBlogDetailFallbackBySlug(slug)
  }
}

export async function generateStaticParams() {
  const fallbackSlugs = isBlogFallbackEnabled()
    ? localBlogDetailFallback.map((article) => article.slug)
    : undefined

  if (shouldSkipBuildTimeCmsFetch()) {
    return (fallbackSlugs ?? []).map((slug) => ({ slug }))
  }

  const slugs = await getArticleSlugs(fallbackSlugs ? { fallback: fallbackSlugs } : undefined)

  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const { isEnabled } = await draftMode()
  const article = await getArticleBySlug(slug, isEnabled)

  if (!article) {
    return {
      title: 'Статья не найдена',
      description: 'Запрошенная статья не найдена.',
    }
  }

  const title = article.seo?.metaTitle ?? article.title
  const description = article.seo?.metaDescription ?? article.excerpt
  const ogImage = article.seo?.ogImageUrl ?? article.coverImage.url ?? FALLBACK_BLOG_COVER
  const publishedTime = article.publishedAt ?? article.publishedAtDisplay
  const authorName = article.author?.name
  const canonical = article.seo?.canonicalUrl ?? `/blog/${article.slug}`

  return {
    title,
    description,
    openGraph: {
      type: 'article',
      title,
      description,
      url: canonical,
      images: ogImage ? [{ url: ogImage, alt: article.seo?.ogImageAlt ?? article.coverImage.alt ?? article.title }] : [],
      publishedTime,
      authors: authorName ? [authorName] : undefined,
    },
    robots: article.seo?.noindex ? { index: false, follow: false } : undefined,
    alternates: { canonical },
  }
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params
  const { isEnabled } = await draftMode()
  const article = await getArticleBySlug(slug, isEnabled)

  if (!article) {
    notFound()
  }

  return <ArticlePage article={article} />
}
