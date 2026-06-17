import 'server-only'

import { getArticleSlugByDocumentId, getCaseSlugByDocumentId } from '@/lib/strapi/queries'

type RevalidationCollection = 'articles' | 'cases'

export type StrapiWebhookPayload = {
  model?: unknown
  uid?: unknown
  entry?: unknown
  event?: unknown
  slug?: unknown
  documentId?: unknown
  document_id?: unknown
  id?: unknown
}

export type RevalidationTarget = {
  collection: RevalidationCollection | null
  slug: string | null
  documentId: string | null
}

export type RevalidationPlan = {
  ok: true
  collection: RevalidationCollection | null
  slug: string | null
  tags: string[]
  paths: string[]
  reason?: string
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {}
}

function asNonEmptyString(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim() : null
}

export function normalizeCollection(value: unknown): RevalidationCollection | null {
  const model = asNonEmptyString(value)?.toLowerCase()

  if (!model) {
    return null
  }

  if (model === 'article' || model === 'articles' || model === 'api::article.article') {
    return 'articles'
  }

  if (model === 'case' || model === 'cases' || model === 'api::case.case') {
    return 'cases'
  }

  return null
}

export function parseStrapiWebhookPayload(payload: unknown): RevalidationTarget {
  const root = asRecord(payload)
  const entry = asRecord(root.entry)
  const collection = normalizeCollection(root.model ?? root.uid ?? entry.model ?? entry.uid)
  const slug = asNonEmptyString(root.slug ?? entry.slug)
  const documentId = asNonEmptyString(
    root.documentId
      ?? root.document_id
      ?? entry.documentId
      ?? entry.document_id
      ?? root.id
      ?? entry.id,
  )

  return { collection, slug, documentId }
}

export async function resolveRevalidationTarget(
  payload: unknown,
): Promise<RevalidationTarget> {
  const target = parseStrapiWebhookPayload(payload)

  if (target.slug || !target.documentId || !target.collection) {
    return target
  }

  const slug = target.collection === 'articles'
    ? await getArticleSlugByDocumentId(target.documentId)
    : await getCaseSlugByDocumentId(target.documentId)

  return { ...target, slug }
}

export function buildRevalidationPlan(target: RevalidationTarget): RevalidationPlan {
  const tags = new Set<string>(['sitemap'])
  const paths = new Set<string>(['/sitemap.xml'])

  if (!target.collection) {
    return {
      ok: true,
      collection: null,
      slug: target.slug,
      tags: [...tags],
      paths: [...paths],
      reason: 'unknown-model',
    }
  }

  if (target.collection === 'articles') {
    tags.add('articles')
    paths.add('/blog')
    if (target.slug) {
      tags.add(`article:${target.slug}`)
      paths.add(`/blog/${target.slug}`)
    }
  }

  if (target.collection === 'cases') {
    tags.add('cases')
    paths.add('/cases')
    if (target.slug) {
      tags.add(`case:${target.slug}`)
      paths.add(`/cases/${target.slug}`)
    }
  }

  return {
    ok: true,
    collection: target.collection,
    slug: target.slug,
    tags: [...tags],
    paths: [...paths],
  }
}
