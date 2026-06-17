# Задача 01. Зафиксировать архитектурное решение Next.js + Strapi

## Цель

Официально зафиксировать переход проекта на **Next.js App Router + Strapi 5** и описать, какие проблемы текущего проекта это решает.

## Контекст

Текущий код — клиентский React/CRA-сайт с React Router, статическими данными проектов в `src/data/projects.js`, клиентским SEO-компонентом и статическим sitemap. Требования к блогу и кейсам требуют:

- публикации новых материалов без доработки сайта разработчиком;
- отдельных URL `/blog/[slug]` и `/cases/[slug]`;
- SEO title/description/OG для каждой записи;
- списка статей/кейсов, тегов, связей и медиа;
- обновляемого sitemap.

## Зависимости

Нет.

## Что сделать

1. Создать файл `docs/adr/0001-nextjs-strapi.md`.
2. Описать выбранную архитектуру:

```text
Next.js App Router = публичный сайт, маршруты, SEO, sitemap, ISR/revalidation
Strapi 5 = CMS, контентные модели, медиа, черновики, публикация, роли
PostgreSQL = production database для Strapi
S3-compatible storage = production media storage
```

3. Зафиксировать отказ от дальнейшего развития CRA как основной платформы для блога и кейсов.
4. Зафиксировать стратегию URL:

```text
/blog
/blog/[slug]
/cases
/cases/[slug]
/projects        -> redirect /cases
/projects/[id]   -> redirect /cases/[slug]
```

5. Зафиксировать API-подход:

```text
Next.js -> Strapi REST API
REST queries use fields + populate
Read-only token for frontend server-side requests
Webhook from Strapi -> Next.js revalidation endpoint
```

6. Зафиксировать окружения:

```text
local       # разработка
staging     # проверка контента и QA
production  # публичный сайт
```

## Рекомендуемый текст решения

```md
# ADR 0001: Next.js + Strapi

Status: Accepted
Date: 2026-05-30

## Decision

Avenir migrates from CRA React SPA to Next.js App Router for public rendering and Strapi 5 for content management.

## Reasons

- Blog and cases require editor-managed publishing.
- SEO metadata and dynamic sitemap should be generated server-side.
- Current static JS data does not scale for regular content publishing.
- Strapi provides content models, media library, Draft & Publish and API access.

## Consequences

- The project becomes a two-app system: web and cms.
- We need environment variables, database, media storage and deployment runbooks.
- Existing `/projects` content will be migrated to `/cases`.
```

## Критерии приёмки

- В репозитории есть ADR с принятым решением.
- В ADR явно написано, что целевой стек — Next.js App Router + Strapi 5.
- В ADR описаны URL, окружения, деплойная модель и миграция `/projects` → `/cases`.
- Команда может ссылаться на ADR при обсуждении дальнейших задач.

## Риски

- Если не зафиксировать deployment target заранее, позже появятся расхождения в env, media storage и revalidation.
- Если оставить `/projects` без редиректа, будут потеряны старые ссылки.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
