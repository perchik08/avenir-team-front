# Avenir Next.js + Strapi Task Checklist

Source roadmap: `docs/avenir-nextjs-strapi-roadmap/ROADMAP.md`

## Status Rules

- `[ ]` means the task is not accepted by QA yet.
- `[x]` means the task passed QA acceptance for its task file.
- Product Owner acceptance is not per-task. It happens only after all 27 tasks are marked `[x]`.
- If Product Owner finds defects during final review, keep existing `[x]` marks as QA history and add follow-up items under `Final PO defects`.

## Task Statuses

Use these labels in notes or handoff comments when a task is between checkbox states:

- `todo`
- `in-progress`
- `dev-done`
- `qa-failed`
- `qa-passed`
- `final-review`
- `accepted`
- `needs-rework`

## Roadmap Tasks

- [x] 01. Зафиксировать архитектурное решение Next.js + Strapi
- [x] 02. Создать монорепо и базовую структуру проекта
- [x] 03. Поднять Next.js App Router приложение
- [x] 04. Перенести layout, header, footer и навигацию
- [x] 05. Перенести landing, service pages, team и legal pages в Next.js
- [x] 06. Поднять Strapi 5 CMS
- [x] 07. Создать общие модели Strapi: Author, Tag, SEO, Link, CTA
- [x] 08. Создать content type `Article` для блога
- [x] 09. Создать content type `Case` для раздела кейсов
- [x] 10. Настроить Strapi permissions, API tokens и webhooks
- [x] 11. Настроить media storage и работу изображений
- [x] 12. Реализовать Strapi client, типы данных и нормализацию ответов
- [x] 13. Реализовать renderer rich text и содержание статьи
- [x] 14. Реализовать страницу `/cases`
- [x] 15. Реализовать страницу `/cases/[slug]`
- [x] 16. Реализовать страницу `/blog`
- [x] 17. Реализовать страницу `/blog/[slug]`
- [x] 18. Настроить связанные материалы и таксономию
- [x] 19. Реализовать SEO, sitemap, robots и structured data
- [x] 20. Настроить preview, draft mode и revalidation
- [x] 21. Мигрировать текущие `PROJECTS` в Strapi как `Case`
- [x] 22. Подготовить тесты и QA checklist
- [x] 23. Подготовить production infrastructure и deployment runbook
- [x] 24. Настроить CI/CD и release process
- [x] 25. Описать workflow для редакторов контента
- [x] 26. Выполнить production launch, cutover и мониторинг
- [x] 27. Сформировать post-launch backlog

## Final PO defects

- [x] 2026-05-31. `major`: `pnpm check:env` rejected the required production
  example file `apps/cms/.env.production.example`. Resolved by updating
  `scripts/check-env.mjs` to allow committed `.env*.example` templates while
  still rejecting real `.env` files.
