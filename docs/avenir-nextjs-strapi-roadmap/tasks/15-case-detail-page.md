# Задача 15. Реализовать страницу `/cases/[slug]`

## Цель

Создать detail page кейса с уникальным URL, хлебными крошками, SEO, обложкой, тегами, rich content и состоянием 404.

## Зависимости

- Задачи 09, 12, 13, 14.

## Структура страницы

1. Хлебные крошки `Главная → Кейсы → Название кейса`.
2. H1 с названием кейса.
3. Краткое описание.
4. Главное изображение.
5. Теги.
6. Основной контент.
7. Дополнительные изображения/материалы, если есть.
8. Ссылка назад к `/cases`.

## Целевая структура

```text
apps/web/src/app/cases/[slug]/page.tsx
apps/web/src/features/cases/CaseDetailPage.tsx
apps/web/src/features/cases/CaseMeta.tsx
apps/web/src/components/navigation/Breadcrumbs.tsx
```

## Page implementation

```tsx
import { notFound } from 'next/navigation'
import { getCaseBySlug, getCaseSlugs } from '@/lib/strapi/queries'
import { CaseDetailPage } from '@/features/cases/CaseDetailPage'

export async function generateStaticParams() {
  const slugs = await getCaseSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const item = await getCaseBySlug(slug)
  if (!item) return { title: 'Кейс не найден' }

  return {
    title: item.seo?.metaTitle ?? item.title,
    description: item.seo?.metaDescription ?? item.description,
    openGraph: {
      title: item.seo?.metaTitle ?? item.title,
      description: item.seo?.metaDescription ?? item.description,
      images: item.seo?.ogImageUrl ?? item.coverImageUrl ? [item.seo?.ogImageUrl ?? item.coverImageUrl] : [],
    },
  }
}

export default async function Page({ params }) {
  const { slug } = await params
  const item = await getCaseBySlug(slug)
  if (!item) notFound()
  return <CaseDetailPage item={item} />
}
```

## Breadcrumbs

```ts
[
  { label: 'Главная', href: '/' },
  { label: 'Кейсы', href: '/cases' },
  { label: case.title },
]
```

## 404

Если slug не найден:

- использовать `notFound()`;
- page `/not-found.tsx` должна быть общей;
- текст: `Кейс не найден` или общий 404.

## Критерии приёмки

- Каждый опубликованный кейс открывается по `/cases/[slug]`.
- Unknown slug показывает 404.
- На странице есть breadcrumbs.
- Title/description/OG уникальны для кейса.
- H1 соответствует названию кейса.
- Основной контент рендерится через общий rich text renderer.
- Есть ссылка назад к списку кейсов.

## Риски

- Если `generateStaticParams` используется без revalidation, новые кейсы могут не появляться до rebuild. Поэтому нужна задача 20.
- Если slug меняется после публикации, старые ссылки сломаются. Нужна редакторская политика: slug не менять без редиректа.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
