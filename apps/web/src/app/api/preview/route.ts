import { draftMode } from 'next/headers'
import { NextResponse } from 'next/server'

import {
  getPreviewArticleBySlug,
  getPreviewCaseBySlug,
} from '@/lib/strapi/queries'

type PreviewCollection = 'articles' | 'cases'

function isPreviewCollection(value: string | null): value is PreviewCollection {
  return value === 'articles' || value === 'cases'
}

function getPreviewPath(collection: PreviewCollection, slug: string) {
  return collection === 'articles' ? `/blog/${slug}` : `/cases/${slug}`
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const secret = url.searchParams.get('secret')
  const collection = url.searchParams.get('collection')
  const slug = url.searchParams.get('slug')?.trim()
  const expectedSecret = process.env.PREVIEW_SECRET

  if (!expectedSecret || secret !== expectedSecret) {
    return new Response('Invalid preview request', { status: 401 })
  }

  if (!isPreviewCollection(collection) || !slug) {
    return new Response('Invalid preview request', { status: 400 })
  }

  const entry = collection === 'articles'
    ? await getPreviewArticleBySlug(slug)
    : await getPreviewCaseBySlug(slug)

  if (!entry) {
    return new Response('Preview target not found', { status: 404 })
  }

  const draft = await draftMode()
  draft.enable()

  return NextResponse.redirect(new URL(getPreviewPath(collection, entry.slug), request.url))
}
