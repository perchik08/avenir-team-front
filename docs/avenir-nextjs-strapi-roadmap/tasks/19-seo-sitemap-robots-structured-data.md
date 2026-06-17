# Задача 19. Реализовать SEO, sitemap, robots и structured data

## Цель

Сделать блог и кейсы SEO-ready: уникальные metadata, canonical, Open Graph, sitemap, robots и JSON-LD.

## Зависимости

- Задачи 14–17.

## Что сделать

### 1. Metadata defaults

В `app/layout.tsx` задать:

```tsx
export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://avenir-team.ru'),
  title: { default: 'Авенир — Заказная разработка под ваш бизнес', template: '%s — Авенир' },
  description: 'Заказная разработка под ваш бизнес: сайты, мобильные приложения, VK Mini Apps, коммерческая разработка.',
}
```

### 2. Page-level metadata

Для статических страниц использовать `export const metadata`.

Для динамических страниц использовать `generateMetadata`:

```text
/cases/[slug]
/blog/[slug]
```

### 3. Sitemap

Создать `apps/web/src/app/sitemap.ts`:

```ts
import type { MetadataRoute } from 'next'
import { getArticleSitemapItems, getCaseSitemapItems } from '@/lib/strapi/queries'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://avenir-team.ru'
  const [articles, cases] = await Promise.all([
    getArticleSitemapItems(),
    getCaseSitemapItems(),
  ])

  return [
    { url: `${siteUrl}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${siteUrl}/cases`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/blog`, changeFrequency: 'weekly', priority: 0.9 },
    ...cases.map((item) => ({
      url: `${siteUrl}/cases/${item.slug}`,
      lastModified: item.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...articles.map((item) => ({
      url: `${siteUrl}/blog/${item.slug}`,
      lastModified: item.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
```

### 4. Robots

Создать `apps/web/src/app/robots.ts`:

```ts
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://avenir-team.ru'

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/'],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
```

### 5. JSON-LD

Для статей добавить `Article`:

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={
    __html: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.excerpt,
      datePublished: article.publishedAt,
      author: { '@type': 'Person', name: article.author.name },
    }),
  }
/>
```

Для breadcrumbs добавить `BreadcrumbList` на article/case pages.

## Критерии приёмки

- Каждая статья имеет уникальные title/description/OG.
- Каждый кейс имеет уникальные title/description/OG.
- `/sitemap.xml` содержит `/blog`, `/cases`, статьи и кейсы.
- `/robots.txt` содержит ссылку на sitemap.
- Canonical URL корректен.
- Старый статический `public/sitemap.xml` больше не используется в Next.js.
- Structured data проходит базовую проверку без явных ошибок.

## Риски

- Если sitemap формируется только на build-time без revalidation, новые URL могут появляться с задержкой.
- Если SEO-поля в CMS пустые, нужно иметь fallback из title/description/excerpt.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
