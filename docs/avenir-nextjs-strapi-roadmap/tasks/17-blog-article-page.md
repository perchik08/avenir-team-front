# Задача 17. Реализовать страницу `/blog/[slug]`

## Цель

Создать detail page статьи: шапка, автор, дата, обложка, содержание, основной контент, дополнительные ссылки и связанные статьи.

## Зависимости

- Задачи 08, 12, 13, 16.

## Структура страницы

1. Шапка статьи:
   - title;
   - coverImage;
   - author;
   - publication date.
2. Содержание статьи:
   - формируется по heading блокам;
   - переход по пунктам;
   - collapsible на mobile.
3. Основной контент.
4. Дополнительные ссылки.
5. Связанные статьи.

## Целевая структура

```text
apps/web/src/app/blog/[slug]/page.tsx
apps/web/src/features/blog/ArticlePage.tsx
apps/web/src/features/blog/ArticleHeader.tsx
apps/web/src/features/blog/RelatedArticles.tsx
apps/web/src/features/blog/AdditionalLinks.tsx
```

## Page implementation

```tsx
import { notFound } from 'next/navigation'
import { getArticleBySlug, getArticleSlugs } from '@/lib/strapi/queries'
import { ArticlePage } from '@/features/blog/ArticlePage'

export async function generateStaticParams() {
  const slugs = await getArticleSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) return { title: 'Статья не найдена' }

  return {
    title: article.seo?.metaTitle ?? article.title,
    description: article.seo?.metaDescription ?? article.excerpt,
    openGraph: {
      type: 'article',
      title: article.seo?.metaTitle ?? article.title,
      description: article.seo?.metaDescription ?? article.excerpt,
      images: article.seo?.ogImageUrl ?? article.coverImageUrl ? [article.seo?.ogImageUrl ?? article.coverImageUrl] : [],
      publishedTime: article.publishedAt,
      authors: article.author?.name ? [article.author.name] : undefined,
    },
  }
}

export default async function Page({ params }) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) notFound()
  return <ArticlePage article={article} />
}
```

## Related articles

На первом этапе связи ручные из Strapi:

```text
Article.relatedArticles -> many-to-many self relation
```

Если связанных статей нет, блок можно не показывать.

## Additional links

Рендерить в конце статьи:

```text
Полезные материалы
- label -> url
```

## Критерии приёмки

- Каждая опубликованная статья открывается по `/blog/[slug]`.
- Unknown slug показывает 404.
- Есть title, cover, author, date.
- Есть содержание статьи, если в контенте есть headings.
- Переходы по содержанию работают.
- Основной контент рендерится корректно.
- Additional links отображаются, если заданы.
- Related articles отображаются, если заданы.
- Metadata уникальна для статьи.

## Риски

- Если дата берётся только из `createdAt`, редактор не сможет управлять датой публикации. Нужно решить, использовать системный `publishedAt` или отдельное поле `publishedAtDisplay`.
- Если relatedArticles включают черновики, frontend должен их отфильтровать или Strapi API не должен их отдавать.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
