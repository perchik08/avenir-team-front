# Задача 16. Реализовать страницу `/blog`

## Цель

Создать страницу списка опубликованных статей с карточками, базовой навигацией по тегам/категориям и SEO.

## Зависимости

- Задачи 08, 12, 13.

## Требования

На странице блога для каждой статьи отображается:

- название;
- изображение обложки;
- автор;
- дата публикации;
- краткое описание, если есть.

## Целевая структура

```text
apps/web/src/app/blog/page.tsx
apps/web/src/features/blog/
  BlogPage.tsx
  BlogCard.tsx
  BlogGrid.tsx
  BlogTagFilter.tsx  # optional для MVP
```

## Server page

```tsx
import type { Metadata } from 'next'
import { getPublishedArticles } from '@/lib/strapi/queries'
import { BlogPage } from '@/features/blog/BlogPage'

export const metadata: Metadata = {
  title: 'Блог',
  description: 'Экспертные материалы, статьи и база знаний компании Авенир.',
}

export default async function Page() {
  const articles = await getPublishedArticles()
  return <BlogPage articles={articles} />
}
```

## Card fields

```ts
export type ArticleCard = {
  title: string
  slug: string
  excerpt?: string
  coverImageUrl?: string | null
  author: { name: string; slug: string }
  publishedAt: string
  tags: Array<{ title: string; slug: string }>
}
```

## Пустое состояние

Если опубликованных статей нет:

```text
Статьи скоро появятся
```

## Optional MVP filtering

Требования блога не требуют поиска на первом этапе, но категоризация нужна для будущего развития. Можно добавить простой tag filter, если это не блокирует запуск.

Приоритет:

1. список опубликованных статей;
2. карточки;
3. переход на статью;
4. потом фильтр по тегу.

## Критерии приёмки

- `/blog` показывает список опубликованных статей.
- Черновики не отображаются.
- Карточка ведёт на `/blog/[slug]`.
- Карточка содержит title, cover, author, date, excerpt.
- Если статей нет, показывается пустое состояние.
- Страница имеет SEO title/description.

## Риски

- Если сразу добавить сложный поиск/категории, scope MVP вырастет. Требования блога прямо исключают сложный поиск из первого этапа.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
