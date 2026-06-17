import type {
  StrapiBlocks,
  StrapiEntityBase,
  StrapiLink,
  StrapiMedia,
  StrapiSeo,
} from './strapi'
import type { EditorialLink, Seo } from './article'
import type { StrapiTag, Tag } from './tag'

export type CaseImage = {
  url: string | null
  alt?: string
  width?: number
  height?: number
}

export type StrapiCase = StrapiEntityBase & {
  title?: string | null
  slug?: string | null
  description?: string | null
  coverImage?: StrapiMedia | null
  tags?: StrapiTag[] | null
  content?: StrapiBlocks | null
  contentMarkdown?: string | null
  clientName?: string | null
  industry?: string | null
  projectType?: string | null
  duration?: string | null
  technologies?: string[] | null
  publicationNotes?: string | null
  date?: string | null
  links?: StrapiLink[] | null
  gallery?: StrapiMedia[] | null
  seo?: StrapiSeo | null
  isFeatured?: boolean | null
  legacyProjectId?: number | null
}

export type CaseCard = {
  title: string
  slug: string
  description: string
  coverImage: CaseImage
  tags: Tag[]
  clientName?: string
  industry?: string
  projectType?: string
  duration?: string
  technologies?: string[]
  publicationNotes?: string
  date?: string
  isFeatured: boolean
  legacyProjectId?: number
  updatedAt?: string
}

export type CaseDetail = CaseCard & {
  content: StrapiBlocks
  contentMarkdown?: string
  links: EditorialLink[]
  gallery: CaseImage[]
  seo: Seo | null
}
