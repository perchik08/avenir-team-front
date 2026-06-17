import type { RichTextNode } from '@/components/rich-text/richTextTypes'

export type StrapiId = number | string

export type StrapiPagination = {
  page: number
  pageSize: number
  pageCount: number
  total: number
}

export type StrapiMeta = {
  pagination?: StrapiPagination
}

export type StrapiListResponse<T> = {
  data: T[]
  meta?: StrapiMeta
}

export type StrapiSingleResponse<T> = {
  data: T | null
  meta?: StrapiMeta
}

export type StrapiEntityBase = {
  id?: StrapiId
  documentId?: string
  createdAt?: string
  updatedAt?: string
  publishedAt?: string | null
}

export type StrapiMedia = StrapiEntityBase & {
  name?: string | null
  alternativeText?: string | null
  caption?: string | null
  width?: number | null
  height?: number | null
  formats?: Record<string, unknown> | null
  hash?: string | null
  ext?: string | null
  mime?: string | null
  size?: number | null
  url?: string | null
  previewUrl?: string | null
  provider?: string | null
}

export type StrapiSeo = {
  id?: StrapiId
  metaTitle?: string | null
  metaDescription?: string | null
  canonicalUrl?: string | null
  ogImage?: StrapiMedia | null
  noindex?: boolean | null
}

export type StrapiLink = {
  id?: StrapiId
  label?: string | null
  url?: string | null
  isExternal?: boolean | null
}

export type StrapiBlocks = RichTextNode[]

export type StrapiQuery = Record<string, unknown>

export type StrapiFetchOptions = RequestInit & {
  tags?: string[]
  revalidate?: false | 0 | number
}
