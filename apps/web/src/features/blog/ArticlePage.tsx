import { LegacyFooterPage } from '@/components/layout/LegacyFooterPage'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { RichTextRenderer } from '@/components/rich-text/RichTextRenderer'
import { TableOfContents } from '@/components/rich-text/TableOfContents'
import { extractTableOfContents } from '@/components/rich-text/richTextAnchors'
import { JsonLd } from '@/components/seo/JsonLd'
import { Button } from '@/components/ui/Button'
import { FALLBACK_BLOG_COVER } from '@/lib/media'
import { absoluteUrl, buildBreadcrumbList } from '@/lib/seo'

import { AdditionalLinks } from './AdditionalLinks'
import { ArticleHeader } from './ArticleHeader'
import { RelatedArticles } from './RelatedArticles'

import type { ArticleDetail } from '@/types/article'

type ArticlePageProps = {
  article: ArticleDetail
}

export function ArticlePage({ article }: ArticlePageProps) {
  const tocItems = extractTableOfContents(article.content)
  const articleUrl = absoluteUrl(`/blog/${article.slug}`)
  const articleImage = absoluteUrl(article.seo?.ogImageUrl ?? article.coverImage.url ?? FALLBACK_BLOG_COVER)
  const datePublished = article.publishedAt ?? article.publishedAtDisplay
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.seo?.metaDescription ?? article.excerpt,
      datePublished,
      dateModified: article.updatedAt ?? datePublished,
      author: article.author
        ? { '@type': 'Person', name: article.author.name }
        : { '@type': 'Organization', name: 'Avenir Team' },
      image: [articleImage],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': articleUrl,
      },
    },
    buildBreadcrumbList([
      { name: 'Главная', item: '/' },
      { name: 'Блог', item: '/blog' },
      { name: article.title, item: `/blog/${article.slug}` },
    ]),
  ]

  return (
    <LegacyFooterPage className="article-detail-with-legacy-footer">
      <main className="article-detail">
        <JsonLd data={jsonLd} />
        <section className="article-detail__hero">
          <Breadcrumbs
            items={[
              { label: 'Главная', href: '/' },
              { label: 'Блог', href: '/blog' },
              { label: article.title },
            ]}
          />
          <ArticleHeader article={article} />
        </section>

        <div className="article-detail__body">
          <aside className="article-detail__toc" aria-label="Навигация по статье">
            <TableOfContents items={tocItems} />
          </aside>
          <article className="article-detail__content" aria-label="Текст статьи">
            <RichTextRenderer content={article.content} />
          </article>
          <AdditionalLinks links={article.additionalLinks} />
          <RelatedArticles articles={article.relatedArticles} />
          <div className="article-detail__footer">
            <Button href="/blog" variant="ghost">Вернуться к блогу</Button>
          </div>
        </div>
      </main>
    </LegacyFooterPage>
  )
}
