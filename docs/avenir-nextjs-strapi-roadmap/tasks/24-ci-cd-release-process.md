# Задача 24. Настроить CI/CD и release process

## Цель

Автоматизировать проверку, сборку и деплой Next.js и Strapi, чтобы релизы были повторяемыми и безопасными.

## Зависимости

- Задачи 02–23.

## Branch strategy

```text
main      -> production
staging   -> staging
feature/* -> development branches
```

## CI pipeline

На каждый pull request:

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm test
pnpm build:web
pnpm build:cms
```

## GitHub Actions пример

```yaml
name: CI

on:
  pull_request:
  push:
    branches: [main, staging]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint
      - run: pnpm test
      - run: pnpm build:web
      - run: pnpm build:cms
```

## Frontend deployment

Если Vercel:

- import `apps/web` as project root;
- env variables задать в Vercel dashboard;
- preview deployments включить для PR;
- production deploy по `main`.

Если VPS:

- собрать Next.js;
- запуск через Node server или Docker;
- reverse proxy;
- PM2/systemd/Docker restart policy.

## Strapi deployment

Для VPS/Docker:

1. Build image.
2. Pull на сервере.
3. Run migrations/schema update.
4. Restart service.
5. Health check `/admin` и `/api`.

## Release checklist

Перед merge в `main`:

- CI green;
- staging smoke tests green;
- Strapi schema changes проверены;
- env variables добавлены;
- migration scripts протестированы;
- backup перед релизом выполнен, если меняется CMS schema.

## Rollback

Frontend:

- Vercel previous deployment или previous Docker image.

CMS:

- rollback image;
- при schema/data migrations rollback сложнее, нужен backup restore plan.

## Критерии приёмки

- Pull request автоматически проверяется.
- Staging deploy работает.
- Production deploy задокументирован.
- Есть rollback-инструкция.
- Secrets хранятся в CI/CD secrets, не в репозитории.

## Риски

- Strapi schema changes могут требовать аккуратного release process. Нельзя деплоить CMS-схему без проверки данных.
- Если Next деплоится раньше CMS schema, frontend может запросить несуществующие поля.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
