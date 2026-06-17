import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

import { CaseDetailPage } from '@/features/cases/CaseDetailPage'
import {
  getLocalCaseDetailFallbackBySlug,
  localCaseDetailFallback,
} from '@/features/cases/localCaseFallback'
import { FALLBACK_CASE_COVER } from '@/lib/media'
import {
  getCaseSlugs,
  getPreviewCaseBySlug,
  getPublishedCaseBySlug,
} from '@/lib/strapi/queries'

import type { CaseDetail } from '@/types/case'

type CasePageProps = {
  params: Promise<{ slug: string }>
}

function isCasesFallbackEnabled() {
  return process.env.AVENIR_ENABLE_CASES_FALLBACK === 'true'
}

function shouldSkipBuildTimeCmsFetch() {
  return process.env.NODE_ENV === 'production'
    && !process.env.STRAPI_URL
    && !process.env.STRAPI_API_TOKEN
}

async function getCaseBySlug(slug: string, preview = false): Promise<CaseDetail | null> {
  if (preview) {
    return getPreviewCaseBySlug(slug)
  }

  if (!isCasesFallbackEnabled()) {
    return getPublishedCaseBySlug(slug)
  }

  try {
    return await getPublishedCaseBySlug(slug)
  } catch {
    return getLocalCaseDetailFallbackBySlug(slug)
  }
}

export async function generateStaticParams() {
  const fallbackSlugs = isCasesFallbackEnabled()
    ? localCaseDetailFallback.map((item) => item.slug)
    : undefined

  if (shouldSkipBuildTimeCmsFetch()) {
    return (fallbackSlugs ?? []).map((slug) => ({ slug }))
  }

  const slugs = await getCaseSlugs(fallbackSlugs ? { fallback: fallbackSlugs } : undefined)

  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const { slug } = await params
  const { isEnabled } = await draftMode()
  const item = await getCaseBySlug(slug, isEnabled)

  if (!item) {
    return {
      title: 'Кейс не найден',
      description: 'Запрошенный кейс не найден.',
    }
  }

  const title = item.seo?.metaTitle ?? item.title
  const description = item.seo?.metaDescription ?? item.description
  const ogImage = item.seo?.ogImageUrl ?? item.coverImage.url ?? FALLBACK_CASE_COVER
  const canonical = item.seo?.canonicalUrl ?? `/cases/${item.slug}`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: canonical,
      images: ogImage ? [{ url: ogImage, alt: item.seo?.ogImageAlt ?? item.coverImage.alt ?? item.title }] : [],
    },
    robots: item.seo?.noindex ? { index: false, follow: false } : undefined,
    alternates: { canonical },
  }
}

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params
  const { isEnabled } = await draftMode()
  const item = await getCaseBySlug(slug, isEnabled)

  if (!item) {
    notFound()
  }

  return <CaseDetailPage item={item} />
}
