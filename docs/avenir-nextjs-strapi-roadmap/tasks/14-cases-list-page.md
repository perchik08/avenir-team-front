# Задача 14. Реализовать страницу `/cases`

## Цель

Создать страницу списка кейсов с хлебными крошками, заголовком, описанием, поиском, тегами, адаптивной сеткой карточек и пустыми состояниями.

## Зависимости

- Задачи 09, 12, 13.

## Требования к странице

Страница `/cases` должна содержать:

1. Хлебные крошки `Главная → Кейсы`.
2. H1 `Кейсы`.
3. Краткое описание раздела.
4. Поисковую строку.
5. Блок тегов.
6. Плитку карточек кейсов.

## Целевая структура

```text
apps/web/src/app/cases/page.tsx
apps/web/src/features/cases/
  CasesPage.tsx
  CasesFilters.tsx       # 'use client'
  CaseCard.tsx
  CaseGrid.tsx
  caseFilter.ts
  caseTypes.ts
```

## Server page

```tsx
// app/cases/page.tsx
import type { Metadata } from 'next'
import { getPublishedCases } from '@/lib/strapi/queries'
import { CasesPage } from '@/features/cases/CasesPage'

export const metadata: Metadata = {
  title: 'Кейсы компании',
  description: 'Реализованные проекты, внедрения и примеры решений для клиентов.',
}

export default async function Page() {
  const cases = await getPublishedCases()
  return <CasesPage cases={cases} />
}
```

## Client filtering

Для MVP фильтрация работает в `CasesFilters` на клиенте:

```ts
export function filterCases(cases, query, activeTagSlug) {
  const q = query.trim().toLowerCase()

  return cases.filter((item) => {
    const matchesTag = activeTagSlug === 'all' || item.tags.some((tag) => tag.slug === activeTagSlug)
    const haystack = [
      item.title,
      item.description,
      ...item.tags.map((tag) => tag.title),
      item.clientName,
      item.industry,
      item.projectType,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    const matchesQuery = !q || haystack.includes(q)
    return matchesTag && matchesQuery
  })
}
```

## Tags

- `Все` — UI-only tag, всегда первый.
- Остальные теги автоматически собираются из опубликованных кейсов.
- Дубликаты исключаются по `slug`.

## Empty states

```text
Нет опубликованных кейсов: "Кейсы скоро появятся"
Нет результатов поиска: "По вашему запросу кейсы не найдены"
```

## Card fields

Карточка содержит:

- изображение или fallback;
- title;
- description;
- tags;
- кликабельную область на `/cases/[slug]`.

## Responsive grid

```css
.case-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

@media (max-width: 1024px) {
  .case-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 640px) {
  .case-grid { grid-template-columns: 1fr; }
}
```

## Критерии приёмки

- `/cases` показывает все опубликованные кейсы.
- Поиск работает по title, description, tags и дополнительным fields.
- Поиск нечувствителен к регистру.
- Поиск работает по частичному совпадению.
- Теги подтягиваются из данных кейсов, не прописаны вручную.
- Тег `Все` сбрасывает фильтрацию по тегам, но не обязан очищать поисковую строку.
- Карточка ведёт на `/cases/[slug]`.
- Сетка адаптивна.
- Есть оба пустых состояния.

## Риски

- Если кейсов станет много, клиентская фильтрация станет менее эффективной. Это переносится в post-launch backlog как server search.
- Если теги сортировать по API order, список может выглядеть случайно. Для MVP сортировать по алфавиту после `Все`.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
