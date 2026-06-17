import Image from 'next/image'
import Link from 'next/link'

import { FALLBACK_BLOG_COVER, IMAGE_SIZES } from '@/lib/media'

import type { BlogPageArticle } from './blogTypes'

type BlogCardProps = {
  article: BlogPageArticle
  priority?: boolean
}

function formatDate(value?: string): string {
  if (!value) {
    return ''
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return value
  }

  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
    year: 'numeric',
  }).format(date)
}

export function BlogCard({ article, priority = false }: BlogCardProps) {
  const imageUrl = article.coverImage.url || FALLBACK_BLOG_COVER
  const imageAlt = article.coverImage.alt || article.title
  const publishedAt = formatDate(article.publishedAtDisplay)
  const authorName = article.author?.name || 'Avenir Team'

  return (
    <article className="blog-card">
      <Link className="blog-card__link" href={`/blog/${article.slug}`} aria-label={`Открыть статью ${article.title}`}>
        <span className="blog-card__image-wrap">
          <Image
            className="blog-card__image"
            src={imageUrl}
            alt={imageAlt}
            width={article.coverImage.width || IMAGE_SIZES.blogCard.width}
            height={article.coverImage.height || IMAGE_SIZES.blogCard.height}
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </span>
        <span className="blog-card__body">
          {article.tags.length > 0 && (
            <span className="blog-card__tags" aria-label="Теги статьи">
              {article.tags.map((tag) => (
                <span className="blog-card__tag" key={tag.slug}>{tag.title}</span>
              ))}
            </span>
          )}
          <span className="blog-card__title">{article.title}</span>
          <span className="blog-card__meta">
            {[authorName, publishedAt].filter(Boolean).join(' · ')}
          </span>
          {article.excerpt && (
            <span className="blog-card__excerpt">{article.excerpt}</span>
          )}
        </span>
      </Link>
    </article>
  )
}
