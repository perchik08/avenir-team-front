import type { StrapiEntityBase } from './strapi'

export type TagScope = 'blog' | 'case' | 'shared'

export type StrapiTag = StrapiEntityBase & {
  title?: string | null
  slug?: string | null
  scope?: TagScope | null
  description?: string | null
}

export type Tag = {
  title: string
  slug: string
  scope?: TagScope
  description?: string
}
