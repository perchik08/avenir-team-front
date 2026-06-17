import 'server-only'

import { StrapiRequestError, strapiFetch } from './client'
import {
  normalizeArticleCard,
  normalizeArticleDetail,
  normalizeCaseCard,
  normalizeCaseDetail,
  normalizeTags,
} from './normalize'

import type { ArticleCard, ArticleDetail, StrapiArticle } from '@/types/article'
import type { CaseCard, CaseDetail, StrapiCase } from '@/types/case'
import type { StrapiListResponse, StrapiQuery } from '@/types/strapi'
import type { StrapiTag, Tag, TagScope } from '@/types/tag'

type ListOptions<T> = {
  fallback?: T[]
}

type ContentStatus = 'published' | 'draft'

export type SitemapItem = {
  slug: string
  updatedAt?: string
}

const mediaFields = ['url', 'alternativeText', 'width', 'height'] as const
const tagFields = ['title', 'slug', 'scope', 'description'] as const
const authorFields = ['name', 'slug', 'position', 'bio', 'isActive'] as const
const linkFields = ['label', 'url', 'isExternal'] as const

const seoPopulate = {
  ogImage: { fields: mediaFields },
} as const

const caseCardPopulate = {
  coverImage: { fields: mediaFields },
  tags: { fields: tagFields },
} as const

const caseDetailPopulate = {
  ...caseCardPopulate,
  links: { fields: linkFields },
  gallery: { fields: mediaFields },
  seo: { populate: seoPopulate },
} as const

const articleCardPopulate = {
  coverImage: { fields: mediaFields },
  author: {
    fields: authorFields,
    populate: { avatar: { fields: mediaFields } },
  },
  tags: { fields: tagFields },
} as const

const articleDetailPopulate = {
  ...articleCardPopulate,
  additionalLinks: { fields: linkFields },
  relatedArticles: {
    fields: ['title', 'slug', 'excerpt', 'publishedAt', 'publishedAtDisplay', 'category', 'isFeatured'],
    populate: articleCardPopulate,
  },
  seo: { populate: seoPopulate },
} as const

async function listOrFallback<T>(
  request: () => Promise<T[]>,
  options?: ListOptions<T>,
): Promise<T[]> {
  try {
    return await request()
  } catch (error) {
    if (options?.fallback) {
      return options.fallback
    }

    throw error
  }
}

function isNotFoundError(error: unknown): boolean {
  return error instanceof StrapiRequestError && error.status === 404
}

function noStoreOptions() {
  return { cache: 'no-store' as const }
}

export async function getPublishedCases(options?: ListOptions<CaseCard>): Promise<CaseCard[]> {
  return listOrFallback(async () => {
    const response = await strapiFetch<StrapiListResponse<StrapiCase>>(
      '/cases',
      {
        status: 'published',
        fields: [
          'title',
          'slug',
          'description',
          'clientName',
          'industry',
          'projectType',
          'duration',
          'technologies',
          'publicationNotes',
          'date',
          'isFeatured',
          'legacyProjectId',
          'updatedAt',
        ],
        populate: caseCardPopulate,
        sort: ['date:desc', 'createdAt:desc'],
      },
      { tags: ['cases'] },
    )

    return response.data.map(normalizeCaseCard)
  }, options)
}

export async function getCaseSlugs(options?: ListOptions<string>): Promise<string[]> {
  return listOrFallback(async () => {
    const response = await strapiFetch<StrapiListResponse<StrapiCase>>(
      '/cases',
      {
        status: 'published',
        fields: ['slug'],
        pagination: { page: 1, pageSize: 100 },
        sort: ['date:desc', 'createdAt:desc'],
      },
      { tags: ['cases'] },
    )

    return response.data
      .map((item) => item.slug)
      .filter((slug): slug is string => Boolean(slug))
  }, options)
}

export async function getCaseSitemapItems(
  options?: ListOptions<SitemapItem>,
): Promise<SitemapItem[]> {
  return listOrFallback(async () => {
    const response = await strapiFetch<StrapiListResponse<StrapiCase>>(
      '/cases',
      {
        status: 'published',
        fields: ['slug', 'updatedAt'],
        pagination: { page: 1, pageSize: 100 },
        sort: ['updatedAt:desc'],
      },
      { tags: ['sitemap', 'cases'] },
    )

    return response.data
      .filter((item): item is StrapiCase & { slug: string } => Boolean(item.slug))
      .map((item) => ({ slug: item.slug, updatedAt: item.updatedAt }))
  }, options)
}

async function getCaseBySlugWithStatus(
  slug: string,
  status: ContentStatus,
): Promise<CaseDetail | null> {
  try {
    const response = await strapiFetch<StrapiListResponse<StrapiCase>>(
      '/cases',
      {
        status,
        filters: { slug: { $eq: slug } },
        fields: [
          'title',
          'slug',
          'description',
          'contentMarkdown',
          'clientName',
          'industry',
          'projectType',
          'duration',
          'technologies',
          'publicationNotes',
          'date',
          'isFeatured',
          'legacyProjectId',
          'updatedAt',
        ],
        populate: caseDetailPopulate,
        pagination: { page: 1, pageSize: 1 },
      },
      status === 'published'
        ? { tags: ['cases', `case:${slug}`] }
        : noStoreOptions(),
    )

    return response.data[0] ? normalizeCaseDetail(response.data[0]) : null
  } catch (error) {
    if (isNotFoundError(error)) {
      return null
    }

    throw error
  }
}

export async function getPublishedCaseBySlug(slug: string): Promise<CaseDetail | null> {
  return getCaseBySlugWithStatus(slug, 'published')
}

export async function getPreviewCaseBySlug(slug: string): Promise<CaseDetail | null> {
  const draft = await getCaseBySlugWithStatus(slug, 'draft')

  return draft ?? getCaseBySlugWithStatus(slug, 'published')
}

export async function getCaseSlugByDocumentId(documentId: string): Promise<string | null> {
  const response = await strapiFetch<StrapiListResponse<StrapiCase>>(
    '/cases',
    {
      status: 'draft',
      filters: { documentId: { $eq: documentId } },
      fields: ['slug'],
      pagination: { page: 1, pageSize: 1 },
    },
    noStoreOptions(),
  )

  return response.data[0]?.slug ?? null
}

export async function getPublishedArticles(
  options?: ListOptions<ArticleCard>,
): Promise<ArticleCard[]> {
  return listOrFallback(async () => {
    const response = await strapiFetch<StrapiListResponse<StrapiArticle>>(
      '/articles',
      {
        status: 'published',
        fields: [
          'title',
          'slug',
          'excerpt',
          'publishedAt',
          'publishedAtDisplay',
          'category',
          'isFeatured',
          'updatedAt',
        ],
        populate: articleCardPopulate,
        sort: ['publishedAtDisplay:desc', 'createdAt:desc'],
      },
      { tags: ['articles'] },
    )

    return response.data.map(normalizeArticleCard)
  }, options)
}

export async function getArticleSlugs(options?: ListOptions<string>): Promise<string[]> {
  return listOrFallback(async () => {
    const response = await strapiFetch<StrapiListResponse<StrapiArticle>>(
      '/articles',
      {
        status: 'published',
        fields: ['slug'],
        pagination: { page: 1, pageSize: 100 },
        sort: ['publishedAtDisplay:desc', 'createdAt:desc'],
      },
      { tags: ['articles'] },
    )

    return response.data
      .map((item) => item.slug)
      .filter((slug): slug is string => Boolean(slug))
  }, options)
}

export async function getArticleSitemapItems(
  options?: ListOptions<SitemapItem>,
): Promise<SitemapItem[]> {
  return listOrFallback(async () => {
    const response = await strapiFetch<StrapiListResponse<StrapiArticle>>(
      '/articles',
      {
        status: 'published',
        fields: ['slug', 'updatedAt'],
        pagination: { page: 1, pageSize: 100 },
        sort: ['updatedAt:desc'],
      },
      { tags: ['sitemap', 'articles'] },
    )

    return response.data
      .filter((item): item is StrapiArticle & { slug: string } => Boolean(item.slug))
      .map((item) => ({ slug: item.slug, updatedAt: item.updatedAt }))
  }, options)
}

async function getArticleBySlugWithStatus(
  slug: string,
  status: ContentStatus,
): Promise<ArticleDetail | null> {
  try {
    const response = await strapiFetch<StrapiListResponse<StrapiArticle>>(
      '/articles',
      {
        status,
        filters: { slug: { $eq: slug } },
        fields: [
          'title',
          'slug',
          'excerpt',
          'publishedAt',
          'publishedAtDisplay',
          'contentMarkdown',
          'category',
          'isFeatured',
          'updatedAt',
        ],
        populate: articleDetailPopulate,
        pagination: { page: 1, pageSize: 1 },
      },
      status === 'published'
        ? { tags: ['articles', `article:${slug}`] }
        : noStoreOptions(),
    )

    return response.data[0] ? normalizeArticleDetail(response.data[0]) : null
  } catch (error) {
    if (isNotFoundError(error)) {
      return null
    }

    throw error
  }
}

export async function getPublishedArticleBySlug(slug: string): Promise<ArticleDetail | null> {
  return getArticleBySlugWithStatus(slug, 'published')
}

export async function getPreviewArticleBySlug(slug: string): Promise<ArticleDetail | null> {
  const draft = await getArticleBySlugWithStatus(slug, 'draft')

  return draft ?? getArticleBySlugWithStatus(slug, 'published')
}

export async function getArticleSlugByDocumentId(documentId: string): Promise<string | null> {
  const response = await strapiFetch<StrapiListResponse<StrapiArticle>>(
    '/articles',
    {
      status: 'draft',
      filters: { documentId: { $eq: documentId } },
      fields: ['slug'],
      pagination: { page: 1, pageSize: 1 },
    },
    noStoreOptions(),
  )

  return response.data[0]?.slug ?? null
}

export async function getTags(scope?: TagScope): Promise<Tag[]> {
  const query: StrapiQuery = {
    fields: tagFields,
    sort: ['title:asc'],
  }

  if (scope) {
    query.filters = { scope: { $in: [scope, 'shared'] } }
  }

  const response = await strapiFetch<StrapiListResponse<StrapiTag>>('/tags', query, {
    tags: ['tags'],
  })

  return normalizeTags(response.data)
}

export async function getTagBySlug(slug: string): Promise<Tag | null> {
  try {
    const response = await strapiFetch<StrapiListResponse<StrapiTag>>(
      '/tags',
      {
        filters: { slug: { $eq: slug } },
        fields: tagFields,
        pagination: { page: 1, pageSize: 1 },
      },
      { tags: ['tags', `tag:${slug}`] },
    )

    return normalizeTags(response.data)[0] ?? null
  } catch (error) {
    if (isNotFoundError(error)) {
      return null
    }

    throw error
  }
}
