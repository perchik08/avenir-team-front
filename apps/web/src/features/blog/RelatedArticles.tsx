import { BlogCard } from './BlogCard'

import type { ArticleCard } from '@/types/article'

type RelatedArticlesProps = {
  articles: ArticleCard[]
}

export function RelatedArticles({ articles }: RelatedArticlesProps) {
  if (articles.length === 0) {
    return null
  }

  return (
    <section className="article-detail__section" aria-labelledby="related-articles-title">
      <h2 id="related-articles-title" className="article-detail__section-title">Связанные статьи</h2>
      <div className="blog-grid article-detail__related-grid">
        {articles.map((article) => (
          <BlogCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  )
}
