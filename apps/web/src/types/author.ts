import type { StrapiEntityBase, StrapiMedia } from './strapi'

export type StrapiAuthor = StrapiEntityBase & {
  name?: string | null
  slug?: string | null
  position?: string | null
  bio?: string | null
  avatar?: StrapiMedia | null
  isActive?: boolean | null
}

export type Author = {
  name: string
  slug: string
  position?: string
  bio?: string
  avatarUrl: string | null
  avatarAlt?: string
  isActive: boolean
}
