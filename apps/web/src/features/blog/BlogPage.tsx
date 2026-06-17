import Link from 'next/link'

import { LegacyFooterPage } from '@/components/layout/LegacyFooterPage'

import { BlogTagFilter } from './BlogTagFilter'
import { getBlogFilterTags } from './blogFilter'

import type { BlogPageArticle } from './blogTypes'

type BlogPageProps = {
  articles: BlogPageArticle[]
}

export function BlogPage({ articles }: BlogPageProps) {
  const tags = getBlogFilterTags(articles)

  return (
    <LegacyFooterPage className="blog-page-with-legacy-footer">
      <main className="blog-page">
        <section className="blog-page__hero">
          <nav className="blog-page__breadcrumbs" aria-label="Хлебные крошки">
            <Link href="/">Главная</Link>
            <span aria-hidden="true">→</span>
            <span>Блог</span>
          </nav>
          <div className="blog-page__intro">
            <p className="blog-page__eyebrow">База знаний</p>
            <h1 className="blog-page__title">Блог</h1>
            <p className="blog-page__description">
              Экспертные материалы, статьи и база знаний компании Авенир.
            </p>
          </div>
        </section>
        <BlogTagFilter articles={articles} tags={tags} />
      </main>
    </LegacyFooterPage>
  )
}
