# Задача 12. Реализовать Strapi client, типы данных и нормализацию ответов

## Цель

Создать единый слой доступа Next.js к Strapi API, чтобы страницы не собирали URL вручную и не дублировали `populate`/`fields`/filter logic.

## Зависимости

- Задачи 06–11.

## Целевая структура

```text
apps/web/src/lib/strapi/
  client.ts
  queries.ts
  media.ts
  normalize.ts
apps/web/src/types/
  strapi.ts
  article.ts
  case.ts
  author.ts
  tag.ts
```

## Что сделать

### 1. Базовый client

```ts
// apps/web/src/lib/strapi/client.ts
import qs from 'qs'

const STRAPI_URL = process.env.STRAPI_URL
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN

if (!STRAPI_URL) throw new Error('STRAPI_URL is not configured')

export async function strapiFetch<T>(
  path: string,
  query?: Record<string, unknown>,
  options?: RequestInit & { tags?: string[] }
): Promise<T> {
  const queryString = query
    ? `?${qs.stringify(query, { encodeValuesOnly: true })}`
    : ''

  const res = await fetch(`${STRAPI_URL}/api${path}${queryString}`, {
    ...options,
    headers: {
      ...(STRAPI_API_TOKEN ? { Authorization: `Bearer ${STRAPI_API_TOKEN}` } : {}),
      ...(options?.headers ?? {}),
    },
    next: { tags: options?.tags },
  })

  if (!res.ok) {
    throw new Error(`Strapi request failed: ${res.status} ${res.statusText}`)
  }

  return res.json() as Promise<T>
}
```

### 2. Query helpers

```ts
export async function getPublishedCases() {
  return strapiFetch('/cases', {
    fields: ['title', 'slug', 'description', 'clientName', 'industry', 'projectType', 'date'],
    populate: {
      coverImage: { fields: ['url', 'alternativeText', 'width', 'height'] },
      tags: { fields: ['title', 'slug'] },
    },
    sort: ['date:desc', 'createdAt:desc'],
  }, { tags: ['cases'] })
}
```

### 3. Нормализация

Нормализовать ответы Strapi в frontend DTO:

```ts
export type CaseCard = {
  title: string
  slug: string
  description: string
  coverImageUrl: string | null
  tags: Array<{ title: string; slug: string }>
  clientName?: string
  industry?: string
  projectType?: string
  date?: string
}
```

Не отдавать весь Strapi response в компоненты напрямую.

### 4. Error handling

- Для списка: если Strapi недоступен, показывать controlled error boundary или fallback.
- Для detail page: если slug не найден — `notFound()`.
- Для build: решить, должен ли build падать при недоступной CMS. Рекомендация: для production build должен падать, для local/staging можно иметь mock fallback только явно.

## Критерии приёмки

- Все запросы к Strapi идут через `strapiFetch`.
- API token не используется в Client Components.
- Для Article и Case есть frontend DTO-типы.
- Есть helpers для получения списков и detail по slug.
- Запросы используют `fields` и `populate`, а не `populate=*` в production pages.

## Риски

- `populate=*` удобно для разработки, но может вернуть лишние данные и ухудшить производительность.
- Если компоненты завязать на сырые Strapi-ответы, любое изменение CMS-схемы будет ломать UI.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
