# Задача 22. Подготовить тесты и QA checklist

## Цель

Проверить, что миграция и новые фичи работают стабильно: маршруты, CMS-интеграция, SEO, поиск/фильтры, адаптивность, preview, revalidation и деплой.

## Зависимости

- Задачи 03–21.

## Уровни проверки

### 1. Unit tests

Покрыть:

```text
caseFilter.ts
slug helpers
richTextAnchors.ts
Strapi normalize functions
getStrapiMediaUrl
```

Пример:

```ts
describe('filterCases', () => {
  it('filters by query and tag together', () => {
    const result = filterCases(cases, 'crm', 'sales')
    expect(result).toHaveLength(1)
  })
})
```

### 2. Integration checks

Проверить Strapi client:

- fetch list articles;
- fetch article by slug;
- fetch list cases;
- fetch case by slug;
- handle 404/not found.

### 3. E2E smoke tests

Использовать Playwright или аналог.

Сценарии:

```text
/ opens
/cases opens
/cases search returns filtered result
/cases tag filter works
/cases/[slug] opens
/blog opens
/blog/[slug] opens
unknown case slug returns 404
unknown blog slug returns 404
```

### 4. SEO QA

Проверить:

- title;
- description;
- canonical;
- Open Graph;
- H1;
- sitemap;
- robots;
- JSON-LD.

### 5. Responsive QA

Breakpoints:

```text
1440 desktop
1024 tablet landscape
768 tablet/mobile
390 mobile
```

Особенно проверить:

- cases grid: 3/2/1 columns;
- tags wrap/horizontal scroll;
- blog article TOC collapse;
- breadcrumbs mobile;
- images ratio.

### 6. CMS QA

Редакторские сценарии:

```text
create draft article
preview draft article
publish article
see article on /blog
unpublish article
article disappears from /blog
create case
publish case
filter case by tag
```

## CI commands

```bash
pnpm lint
pnpm test
pnpm build:web
pnpm build:cms
```

## Критерии приёмки

- Все unit tests проходят.
- E2E smoke tests проходят на staging.
- `/sitemap.xml` содержит опубликованные статьи и кейсы.
- Preview и revalidation проверены вручную.
- QA checklist подписан перед production launch.

## Риски

- Без E2E легко пропустить broken redirects или 404 на динамических страницах.
- Без SEO QA можно запустить страницы с одинаковыми title/description.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
