import type { Author, StrapiAuthor } from '@/types/author'
import type {
  ArticleCard,
  ArticleDetail,
  ArticleImage,
  EditorialLink,
  Seo,
  StrapiArticle,
} from '@/types/article'
import type { CaseCard, CaseDetail, CaseImage, StrapiCase } from '@/types/case'
import type { StrapiLink, StrapiMedia, StrapiSeo } from '@/types/strapi'
import type { StrapiTag, Tag } from '@/types/tag'
import { markdownToRichText } from '@/components/rich-text/markdownToRichText'

import { getStrapiMediaUrl } from './media'

function optionalString(value?: string | null): string | undefined {
  return value || undefined
}

function optionalStringArray(value?: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string' && item.length > 0) : []
}

function normalizeMedia(media?: StrapiMedia | null): ArticleImage {
  return {
    url: getStrapiMediaUrl(media?.url),
    alt: optionalString(media?.alternativeText),
    width: media?.width ?? undefined,
    height: media?.height ?? undefined,
  }
}

export function normalizeTag(tag: StrapiTag): Tag | null {
  if (!tag.title || !tag.slug) {
    return null
  }

  return {
    title: tag.title,
    slug: tag.slug,
    scope: tag.scope ?? undefined,
    description: optionalString(tag.description),
  }
}

export function normalizeTags(tags?: StrapiTag[] | null): Tag[] {
  return (tags ?? []).map(normalizeTag).filter((tag): tag is Tag => tag !== null)
}

export function normalizeAuthor(author?: StrapiAuthor | null): Author | null {
  if (!author?.name || !author.slug) {
    return null
  }

  return {
    name: author.name,
    slug: author.slug,
    position: optionalString(author.position),
    bio: optionalString(author.bio),
    avatarUrl: getStrapiMediaUrl(author.avatar?.url),
    avatarAlt: optionalString(author.avatar?.alternativeText),
    isActive: author.isActive ?? true,
  }
}

export function normalizeLink(link: StrapiLink): EditorialLink | null {
  if (!link.label || !link.url) {
    return null
  }

  return {
    label: link.label,
    url: link.url,
    isExternal: link.isExternal ?? true,
  }
}

export function normalizeLinks(links?: StrapiLink[] | null): EditorialLink[] {
  return (links ?? [])
    .map(normalizeLink)
    .filter((link): link is EditorialLink => link !== null)
}

export function normalizeSeo(seo?: StrapiSeo | null): Seo | null {
  if (!seo) {
    return null
  }

  return {
    metaTitle: optionalString(seo.metaTitle),
    metaDescription: optionalString(seo.metaDescription),
    canonicalUrl: optionalString(seo.canonicalUrl),
    ogImageUrl: getStrapiMediaUrl(seo.ogImage?.url),
    ogImageAlt: optionalString(seo.ogImage?.alternativeText),
    noindex: seo.noindex ?? false,
  }
}

export function normalizeArticleCard(article: StrapiArticle): ArticleCard {
  return {
    title: article.title ?? '',
    slug: article.slug ?? '',
    excerpt: optionalString(article.excerpt),
    coverImage: normalizeMedia(article.coverImage),
    author: normalizeAuthor(article.author),
    publishedAt: optionalString(article.publishedAt),
    publishedAtDisplay: optionalString(article.publishedAtDisplay),
    tags: normalizeTags(article.tags),
    category: optionalString(article.category),
    isFeatured: article.isFeatured ?? false,
    updatedAt: optionalString(article.updatedAt),
  }
}

export function normalizeArticleDetail(article: StrapiArticle): ArticleDetail {
  const contentMarkdown = optionalString(article.contentMarkdown)

  return {
    ...normalizeArticleCard(article),
    content: contentMarkdown ? markdownToRichText(contentMarkdown) : article.content ?? [],
    contentMarkdown,
    additionalLinks: normalizeLinks(article.additionalLinks),
    relatedArticles: (article.relatedArticles ?? [])
      .filter((item) => item.publishedAt !== null)
      .map(normalizeArticleCard)
      .filter((item) => Boolean(item.title && item.slug)),
    seo: normalizeSeo(article.seo),
  }
}

export function normalizeCaseCard(item: StrapiCase): CaseCard {
  return {
    title: item.title ?? '',
    slug: item.slug ?? '',
    description: item.description ?? '',
    coverImage: normalizeMedia(item.coverImage) as CaseImage,
    tags: normalizeTags(item.tags),
    clientName: optionalString(item.clientName),
    industry: optionalString(item.industry),
    projectType: optionalString(item.projectType),
    duration: optionalString(item.duration),
    technologies: optionalStringArray(item.technologies),
    publicationNotes: optionalString(item.publicationNotes),
    date: optionalString(item.date),
    isFeatured: item.isFeatured ?? false,
    legacyProjectId: item.legacyProjectId ?? undefined,
    updatedAt: optionalString(item.updatedAt),
  }
}

export function normalizeCaseDetail(item: StrapiCase): CaseDetail {
  const contentMarkdown = optionalString(item.contentMarkdown)

  return {
    ...normalizeCaseCard(item),
    content: contentMarkdown ? markdownToRichText(contentMarkdown) : item.content ?? [],
    contentMarkdown,
    links: normalizeLinks(item.links),
    gallery: (item.gallery ?? []).map((image) => normalizeMedia(image) as CaseImage),
    seo: normalizeSeo(item.seo),
  }
}
