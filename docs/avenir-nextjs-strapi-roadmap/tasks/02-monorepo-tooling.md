# Задача 02. Создать монорепо и базовую структуру проекта

## Цель

Подготовить репозиторий для двух приложений: публичного сайта на Next.js и CMS на Strapi.

## Зависимости

- Задача 01.

## Целевая структура

```text
.
├── apps/
│   ├── web/              # Next.js App Router
│   └── cms/              # Strapi 5
├── docs/
│   ├── adr/
│   ├── deployment/
│   └── editor-guide/
├── scripts/
│   ├── migrate-projects-to-cases.ts
│   └── check-env.ts
├── package.json
├── pnpm-workspace.yaml
├── .env.example
├── .gitignore
└── README.md
```

## Что сделать

1. Создать ветку:

```bash
git checkout -b feature/nextjs-strapi-platform
```

2. Создать `pnpm-workspace.yaml`:

```yaml
packages:
  - "apps/*"
  - "packages/*"
```

3. Создать root `package.json`:

```json
{
  "private": true,
  "scripts": {
    "dev": "pnpm -r --parallel dev",
    "dev:web": "pnpm --filter web dev",
    "dev:cms": "pnpm --filter cms develop",
    "build": "pnpm -r build",
    "build:web": "pnpm --filter web build",
    "build:cms": "pnpm --filter cms build",
    "lint": "pnpm -r lint",
    "test": "pnpm -r test"
  },
  "engines": {
    "node": ">=20"
  }
}
```

4. Добавить `.nvmrc`:

```text
20
```

5. Обновить `.gitignore`:

```gitignore
node_modules
.next
build
dist
.env
.env.*
!.env.example
apps/cms/.tmp
apps/cms/public/uploads
.DS_Store
```

6. Создать корневой `.env.example`:

```bash
# Shared
NODE_ENV=development
PUBLIC_SITE_URL=http://localhost:3000

# Next.js web
NEXT_PUBLIC_SITE_URL=http://localhost:3000
STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=
REVALIDATION_SECRET=
PREVIEW_SECRET=

# Strapi CMS
HOST=0.0.0.0
PORT=1337
APP_KEYS=
API_TOKEN_SALT=
ADMIN_JWT_SECRET=
TRANSFER_TOKEN_SALT=
JWT_SECRET=
DATABASE_CLIENT=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=avenir_cms
DATABASE_USERNAME=avenir
DATABASE_PASSWORD=avenir
DATABASE_SSL=false
CLIENT_URL=http://localhost:3000
```

7. Добавить `docs/README.md` с ссылками на ADR, roadmap и deployment docs.

## Важные правила

- Секреты не коммитить.
- Lockfile коммитить.
- Strapi и Next.js не должны иметь циклических зависимостей.
- Все env-переменные должны быть описаны до первого деплоя.

## Критерии приёмки

- Репозиторий запускается из root через `pnpm dev:web` и `pnpm dev:cms` после создания приложений.
- Есть `apps/web` и `apps/cms` placeholders или уже созданные приложения.
- Есть root scripts для dev/build/lint/test.
- Есть `.env.example` без реальных секретов.

## Риски

- Если начать с двух отдельных репозиториев, усложнится согласование типов, env и release-процесса.
- Если оставить npm без workspaces, команды запуска и CI будут более хрупкими.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
