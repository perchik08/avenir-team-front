import type {
  StrapiBlocks,
  StrapiEntityBase,
  StrapiLink,
  StrapiMedia,
  StrapiSeo,
} from './strapi'
import type { Author, StrapiAuthor } from './author'
import type { StrapiTag, Tag } from './tag'

export type Seo = {
  metaTitle?: string
  metaDescription?: string
  canonicalUrl?: string
  ogImageUrl: string | null
  ogImageAlt?: string
  noindex: boolean
}

export type EditorialLink = {
  label: string
  url: string
  isExternal: boolean
}

export type ArticleImage = {
  url: string | null
  alt?: string
  width?: number
  height?: number
}

export type StrapiArticle = StrapiEntityBase & {
  title?: string | null
  slug?: string | null
  excerpt?: string | null
  coverImage?: StrapiMedia | null
  author?: StrapiAuthor | null
  publishedAtDisplay?: string | null
  content?: StrapiBlocks | null
  contentMarkdown?: string | null
  additionalLinks?: StrapiLink[] | null
  relatedArticles?: StrapiArticle[] | null
  tags?: StrapiTag[] | null
  category?: string | null
  seo?: StrapiSeo | null
  isFeatured?: boolean | null
}

export type ArticleCard = {
  title: string
  slug: string
  excerpt?: string
  coverImage: ArticleImage
  author: Author | null
  publishedAt?: string
  publishedAtDisplay?: string
  tags: Tag[]
  category?: string
  isFeatured: boolean
  updatedAt?: string
}

export type ArticleDetail = ArticleCard & {
  content: StrapiBlocks
  contentMarkdown?: string
  additionalLinks: EditorialLink[]
  relatedArticles: ArticleCard[]
  seo: Seo | null
}
