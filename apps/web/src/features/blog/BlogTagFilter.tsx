'use client'

import { useMemo, useState } from 'react'
import clsx from 'clsx'

import { BlogGrid } from './BlogGrid'
import { ALL_BLOG_TAG, filterArticlesByTag } from './blogFilter'

import type { BlogFilterTag, BlogPageArticle } from './blogTypes'

type BlogTagFilterProps = {
  articles: BlogPageArticle[]
  tags: BlogFilterTag[]
}

export function BlogTagFilter({ articles, tags }: BlogTagFilterProps) {
  const [activeTagSlug, setActiveTagSlug] = useState(ALL_BLOG_TAG.slug)
  const filteredArticles = useMemo(
    () => filterArticlesByTag(articles, activeTagSlug),
    [articles, activeTagSlug],
  )
  const hasPublishedArticles = articles.length > 0
  const emptyMessage = hasPublishedArticles
    ? 'По выбранному тегу статьи не найдены'
    : 'Статьи скоро появятся'

  return (
    <section className="blog-page__browser" aria-label="Фильтр статей">
      {tags.length > 1 && (
        <div className="blog-page__tags" aria-label="Теги">
          {tags.map((tag) => (
            <button
              className={clsx(
                'blog-page__tag',
                tag.slug === activeTagSlug && 'blog-page__tag_active',
              )}
              key={tag.slug}
              type="button"
              aria-pressed={tag.slug === activeTagSlug}
              onClick={() => setActiveTagSlug(tag.slug)}
            >
              {tag.title}
            </button>
          ))}
        </div>
      )}

      {filteredArticles.length > 0 ? (
        <BlogGrid articles={filteredArticles} />
      ) : (
        <p className="blog-page__empty" role="status">{emptyMessage}</p>
      )}
    </section>
  )
}
