# Roadmap: миграция Avenir на Next.js + Strapi

Этот пакет содержит конкретный roadmap и набор Markdown-задач для перехода текущего сайта Avenir с клиентского React/CRA на связку **Next.js App Router + Strapi 5**.

## Принятые допущения

1. Новый стек: **Next.js App Router + TypeScript** для публичного сайта и **Strapi 5 + PostgreSQL** для CMS.
2. Структура репозитория: монорепо с двумя приложениями:

```text
apps/
  web/   # Next.js public site
  cms/   # Strapi CMS
```

3. Деплой по умолчанию:
   - `apps/web` — Vercel или совместимый Node-хостинг с поддержкой Next.js;
   - `apps/cms` — VPS/Docker + PostgreSQL + persistent media storage;
   - media в продакшене — S3-compatible storage или другой внешний provider, не эфемерная файловая система контейнера.
4. Старый раздел `/projects` становится источником данных для нового `/cases`; после миграции нужны редиректы `/projects` → `/cases` и `/projects/:id` → `/cases/:slug`.
5. Для MVP поиск по кейсам реализуется на клиенте по уже загруженному списку опубликованных кейсов. Серверный поиск выносится в post-launch backlog.

## Как пользоваться файлами

- Начать с `ROADMAP.md`.
- Затем идти по файлам в `tasks/` по порядку.
- Каждый файл — самостоятельная задача с целью, зависимостями, шагами, критериями приёмки и рисками.
- Задачи можно переносить в Jira/Linear/YouTrack почти без переработки.
- Post-launch идеи после MVP фиксируются в [`../post-launch-backlog.md`](../post-launch-backlog.md) и не должны расширять launch scope без отдельного решения команды.

## Состав пакета

```text
README.md
ROADMAP.md
SOURCES.md
tasks/
  01-architecture-adr-nextjs-strapi.md
  02-monorepo-tooling.md
  03-bootstrap-nextjs-web.md
  04-port-layout-header-navigation.md
  05-port-landing-static-pages.md
  06-bootstrap-strapi-cms.md
  07-strapi-shared-content-models.md
  08-strapi-blog-content-type.md
  09-strapi-cases-content-type.md
  10-strapi-permissions-tokens-webhooks.md
  11-strapi-media-storage.md
  12-nextjs-strapi-client-types.md
  13-rich-text-renderer-and-toc.md
  14-cases-list-page.md
  15-case-detail-page.md
  16-blog-list-page.md
  17-blog-article-page.md
  18-related-content-taxonomy.md
  19-seo-sitemap-robots-structured-data.md
  20-preview-draft-mode-revalidation.md
  21-migrate-existing-projects-to-cases.md
  22-testing-and-qa.md
  23-deployment-infrastructure.md
  24-ci-cd-release-process.md
  25-content-editor-workflow.md
  26-launch-cutover-monitoring.md
  27-post-launch-backlog.md
```

## Ключевая логика решения

Текущий проект является клиентским React-приложением на Create React App с React Router, статическими данными проектов в `src/data/projects.js`, route-level SEO через клиентский компонент и статическим `public/sitemap.xml`. Для блога и кейсов это становится ограничением, потому что требования требуют публикации без разработчика, уникальных slug, SEO-метаданных, sitemap и богатого контента.

Поэтому целевое состояние:

- Strapi хранит статьи, кейсы, авторов, теги, медиа и SEO-поля.
- Next.js рендерит публичные страницы `/blog`, `/blog/[slug]`, `/cases`, `/cases/[slug]`.
- Публикация в Strapi через Draft & Publish запускает revalidation в Next.js.
- Sitemap и metadata формируются динамически на основе опубликованного контента.
