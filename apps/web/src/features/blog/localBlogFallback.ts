import { FALLBACK_BLOG_COVER, IMAGE_SIZES } from '@/lib/media'

import type { ArticleDetail } from '@/types/article'
import type { BlogPageArticle } from './blogTypes'

const fallbackAuthor = {
  name: 'Avenir Team',
  slug: 'avenir-team',
  avatarUrl: null,
  isActive: true,
}

export const localBlogFallback: BlogPageArticle[] = [
  {
    title: 'Как подготовить бизнес к запуску цифрового продукта',
    slug: 'digital-product-discovery',
    excerpt: 'Разбираем, какие решения стоит принять до старта разработки, чтобы MVP не превратился в долгий эксперимент.',
    coverImage: {
      url: FALLBACK_BLOG_COVER,
      alt: 'Абстрактная обложка статьи о запуске цифрового продукта',
      width: IMAGE_SIZES.blogCard.width,
      height: IMAGE_SIZES.blogCard.height,
    },
    author: fallbackAuthor,
    publishedAtDisplay: '2026-01-20',
    tags: [
      { title: 'Продукт', slug: 'product', scope: 'blog' },
      { title: 'MVP', slug: 'mvp', scope: 'blog' },
    ],
    category: 'Product',
    isFeatured: true,
  },
  {
    title: 'Что учесть при интеграции CRM и аналитики',
    slug: 'crm-analytics-integration',
    excerpt: 'Короткий чеклист по данным, ролям и процессам, который помогает избежать ручных сверок после релиза.',
    coverImage: {
      url: FALLBACK_BLOG_COVER,
      alt: 'Абстрактная обложка статьи об интеграции CRM и аналитики',
      width: IMAGE_SIZES.blogCard.width,
      height: IMAGE_SIZES.blogCard.height,
    },
    author: fallbackAuthor,
    publishedAtDisplay: '2025-12-12',
    tags: [
      { title: 'CRM', slug: 'crm', scope: 'blog' },
      { title: 'Аналитика', slug: 'analytics', scope: 'blog' },
    ],
    category: 'Automation',
    isFeatured: false,
  },
  {
    title: 'Почему редакционный контент лучше хранить в CMS',
    slug: 'cms-editorial-content',
    excerpt: 'Объясняем, где CMS снимает нагрузку с разработки и как не потерять контроль над SEO и публикациями.',
    coverImage: {
      url: FALLBACK_BLOG_COVER,
      alt: 'Абстрактная обложка статьи о CMS для редакционного контента',
      width: IMAGE_SIZES.blogCard.width,
      height: IMAGE_SIZES.blogCard.height,
    },
    author: fallbackAuthor,
    publishedAtDisplay: '2025-11-18',
    tags: [
      { title: 'CMS', slug: 'cms', scope: 'blog' },
      { title: 'SEO', slug: 'seo', scope: 'blog' },
    ],
    category: 'Content',
    isFeatured: false,
  },
]

const fallbackArticleContent: ArticleDetail['content'] = [
  {
    type: 'paragraph',
    children: [
      {
        text: 'Discovery помогает связать бизнес-цели, пользовательские сценарии и ограничения команды до старта разработки.',
      },
    ],
  },
  {
    type: 'heading',
    level: 2,
    children: [{ text: 'Что проверить до старта' }],
  },
  {
    type: 'paragraph',
    children: [
      {
        text: 'Сформулируйте целевую аудиторию, ключевую метрику и список интеграций, которые влияют на первый релиз.',
      },
    ],
  },
  {
    type: 'heading',
    level: 2,
    children: [{ text: 'Как зафиксировать MVP' }],
  },
  {
    type: 'paragraph',
    children: [
      {
        text: 'Опишите пользовательский путь, данные для каждого шага и критерии готовности, чтобы команда видела границы первой версии.',
      },
    ],
  },
]

export const localBlogDetailFallback: ArticleDetail[] = localBlogFallback.map((article, index) => ({
  ...article,
  content: index === 0 ? fallbackArticleContent : [
    {
      type: 'heading',
      level: 2,
      children: [{ text: article.title }],
    },
    {
      type: 'paragraph',
      children: [{ text: article.excerpt ?? 'Материал скоро будет дополнен.' }],
    },
  ],
  additionalLinks: index === 0 ? [
    {
      label: 'Посмотреть кейсы',
      url: '/cases',
      isExternal: false,
    },
    {
      label: 'Связаться с командой',
      url: '/#contacts',
      isExternal: false,
    },
  ] : [],
  relatedArticles: localBlogFallback
    .filter((related) => related.slug !== article.slug)
    .slice(0, 2),
  seo: {
    metaTitle: article.title,
    metaDescription: article.excerpt,
    canonicalUrl: `/blog/${article.slug}`,
    ogImageUrl: article.coverImage.url,
    ogImageAlt: article.coverImage.alt,
    noindex: false,
  },
}))

export function getLocalBlogDetailFallbackBySlug(slug: string): ArticleDetail | null {
  return localBlogDetailFallback.find((article) => article.slug === slug) ?? null
}
