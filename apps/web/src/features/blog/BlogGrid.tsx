import { BlogCard } from './BlogCard'

import type { BlogPageArticle } from './blogTypes'

type BlogGridProps = {
  articles: BlogPageArticle[]
}

export function BlogGrid({ articles }: BlogGridProps) {
  return (
    <div className="blog-grid" data-testid="blog-grid">
      {articles.map((article, index) => (
        <BlogCard article={article} key={article.slug} priority={index === 0} />
      ))}
    </div>
  )
}
