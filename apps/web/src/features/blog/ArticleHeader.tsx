import Image from 'next/image'

import { FALLBACK_BLOG_COVER, IMAGE_SIZES } from '@/lib/media'

import type { ArticleDetail } from '@/types/article'

type ArticleHeaderProps = {
  article: ArticleDetail
}

function formatArticleDate(value?: string): string {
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

export function ArticleHeader({ article }: ArticleHeaderProps) {
  const imageSrc = article.coverImage.url || FALLBACK_BLOG_COVER
  const imageAlt = article.coverImage.alt || article.title
  const authorName = article.author?.name || 'Avenir Team'
  const publishedAt = formatArticleDate(article.publishedAtDisplay ?? article.publishedAt)

  return (
    <header className="article-detail__header">
      <div className="article-detail__intro">
        <p className="article-detail__eyebrow">Статья</p>
        <h1 className="article-detail__title">{article.title}</h1>
        {article.excerpt && (
          <p className="article-detail__excerpt">{article.excerpt}</p>
        )}
        <div className="article-detail__meta" aria-label="Информация о статье">
          <span>{authorName}</span>
          {publishedAt && (
            <>
              <span aria-hidden="true">·</span>
              <time dateTime={article.publishedAtDisplay ?? article.publishedAt}>{publishedAt}</time>
            </>
          )}
        </div>
        {article.tags.length > 0 && (
          <ul className="article-detail__tags" aria-label="Теги статьи">
            {article.tags.map((tag) => (
              <li key={tag.slug} className="article-detail__tag">
                {tag.title}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="article-detail__cover">
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={article.coverImage.width ?? IMAGE_SIZES.blogDetailCover.width}
          height={article.coverImage.height ?? IMAGE_SIZES.blogDetailCover.height}
          className="article-detail__cover-img"
          priority
          sizes="(max-width: 768px) 100vw, 1200px"
        />
      </div>
    </header>
  )
}
