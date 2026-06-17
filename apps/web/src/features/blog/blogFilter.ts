import type { BlogFilterTag, BlogPageArticle } from './blogTypes'

export const ALL_BLOG_TAG: BlogFilterTag = {
  title: 'Все',
  slug: 'all',
}

function byTitle(a: BlogFilterTag, b: BlogFilterTag): number {
  return a.title.localeCompare(b.title, 'ru', { sensitivity: 'base' })
}

export function getBlogFilterTags(articles: BlogPageArticle[]): BlogFilterTag[] {
  const tagsBySlug = new Map<string, BlogFilterTag>()

  articles.forEach((article) => {
    article.tags.forEach((tag) => {
      if (!tagsBySlug.has(tag.slug)) {
        tagsBySlug.set(tag.slug, {
          title: tag.title,
          slug: tag.slug,
        })
      }
    })
  })

  return [
    ALL_BLOG_TAG,
    ...Array.from(tagsBySlug.values()).sort(byTitle),
  ]
}

export function filterArticlesByTag(
  articles: BlogPageArticle[],
  activeTagSlug: string,
): BlogPageArticle[] {
  if (activeTagSlug === ALL_BLOG_TAG.slug) {
    return articles
  }

  return articles.filter((article) => (
    article.tags.some((tag) => tag.slug === activeTagSlug)
  ))
}
