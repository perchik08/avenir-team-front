# Avenir Team

> Публичный сайт и CMS-пространство Avenir Team.

Avenir Team - это pnpm-монорепозиторий с публичным сайтом на Next.js и CMS на Strapi 5. Проект отвечает за маркетинговые страницы, кейсы, блог, информацию о команде и компании, SEO-маршруты, preview/revalidation-потоки и конфигурацию production-деплоя.

## Стек

| Область | Технологии |
| --- | --- |
| Пакетный менеджер | pnpm 10.18.0 |
| Runtime | Node.js 20+ |
| Web-приложение | Next.js App Router, React 19, TypeScript |
| CMS | Strapi 5, TypeScript |
| База данных | PostgreSQL |
| Стилизация | CSS modules/global CSS по соглашениям приложения |
| Деплой | Docker Compose, GitHub Actions, Ansible/nginx assets |

## Структура репозитория

```text
.
├── apps/
│   ├── web/                 # Публичный сайт на Next.js
│   └── cms/                 # CMS на Strapi 5
├── deploy/                  # Подготовка сервера, nginx, backup/restore-скрипты
├── scripts/                 # CI, smoke, миграции и проверки контента
├── src/                     # Legacy CRA-код, сохранен как источник для миграции
├── public/                  # Legacy public-assets на время миграции
├── compose.production.yml   # Production-like стек web/cms/postgres
├── pnpm-workspace.yaml      # Описание workspace-пакетов
└── package.json             # Корневые orchestration-скрипты
```

## Быстрый старт

```bash
pnpm install
cp .env.example .env
cp apps/cms/.env.example apps/cms/.env
cp apps/web/.env.production.example apps/web/.env.production
```

Сгенерируйте локальные Strapi-секреты для каждого значения `to_be_generated`:

```bash
openssl rand -base64 32
```

Запустите PostgreSQL, CMS и web-приложение:

```bash
docker compose --env-file .env -f compose.production.yml up -d postgres
pnpm dev:cms
pnpm dev:web
```

Локальные адреса:

| Сервис | URL |
| --- | --- |
| Web | `http://localhost:3000` |
| Strapi admin | `http://localhost:1337/admin` |

## Окружение

Корневой `.env.example` описывает общие локальные переменные для обоих приложений. Production-примеры для конкретных приложений находятся здесь:

- `apps/web/.env.production.example`
- `apps/cms/.env.production.example`

Важные переменные:

| Переменная | Назначение |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Публичный canonical URL web-приложения |
| `STRAPI_URL` | Server-side URL, по которому Next.js читает CMS-контент |
| `STRAPI_API_TOKEN` | Read-only Strapi Content API token для Next.js |
| `PREVIEW_SECRET` | Общий секрет для Next.js draft preview |
| `REVALIDATION_SECRET` | Общий секрет для Strapi-to-Next revalidation |
| `DATABASE_*` | Настройки подключения Strapi к PostgreSQL |
| `S3_*` | S3-compatible media storage для staging/production |

Не коммитьте реальные секреты, admin credentials, сгенерированные токены и production `.env`-файлы.

## Скрипты

Команды выполняются из корня репозитория:

| Команда | Описание |
| --- | --- |
| `pnpm dev` | Запустить все workspace dev-скрипты параллельно |
| `pnpm dev:web` | Запустить Next.js dev server |
| `pnpm dev:cms` | Запустить Strapi в development-режиме |
| `pnpm build` | Собрать все workspace-пакеты |
| `pnpm build:web` | Собрать только web-приложение |
| `pnpm build:cms` | Собрать только CMS |
| `pnpm lint` | Запустить workspace lint/type checks |
| `pnpm test` | Запустить static, SEO, smoke и CMS-проверки |
| `pnpm check:ci` | Запустить полный CI verification pipeline |
| `pnpm check:env` | Проверить обязательную конфигурацию окружения |
| `pnpm check:launch-smoke` | Запустить launch smoke checks |
| `pnpm check:legacy-projects` | Проверить legacy project redirects |

## Контентная модель

Strapi хранит структурированный контент для блога и страниц кейсов:

- `Author`
- `Tag`
- `Article`
- `Case`
- shared SEO/link/CTA components

Next.js читает CMS-контент через server-side helpers. Не переносите Strapi-токены и CMS-доступ в Client Components. Для локальных smoke-тестов `/cases` и `/blog` есть fallback-флаги, но в production они должны оставаться выключенными.

## SEO и маршруты

- Next.js управляет `sitemap.xml` через `apps/web/src/app/sitemap.ts`.
- Next.js управляет `robots.txt` через `apps/web/src/app/robots.ts`.
- Legacy URL `/projects` навсегда редиректится на `/cases`.
- Числовые legacy project redirects синхронизируются с `scripts/legacy-projects.json`.

## Деплой

Production-like стек описан в `compose.production.yml` и включает:

- `web` на `127.0.0.1:3000`
- `cms` на `127.0.0.1:1337`
- `postgres`
- persistent volumes для PostgreSQL и CMS uploads

Файлы поддержки деплоя:

- `.github/workflows/ci-cd.yml`
- `deploy/ansible/`
- `deploy/nginx/`
- `deploy/scripts/backup-postgres.sh`
- `deploy/scripts/restore-postgres.sh`

Запускайте `pnpm check:deployment` перед изменением deployment-скриптов или compose-конфигурации.

## Документация

| Документ | Описание |
| --- | --- |
| `apps/web/README.md` | Заметки по web-приложению, правила CMS data access, SEO, legacy redirects |
| `apps/cms/README.md` | Настройка CMS, контентная модель, API-поля, media storage, integration security |
| `.ai-factory/DESCRIPTION.md` | Краткое описание проекта и обнаруженный стек |
| `.ai-factory/ARCHITECTURE.md` | Архитектурные правила и dependency rules |
| `AGENTS.md` | Project map для AI-агентов |
