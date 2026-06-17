# Задача 06. Поднять Strapi 5 CMS

## Цель

Создать приложение `apps/cms` на Strapi 5, подключить PostgreSQL и подготовить базовую конфигурацию для local/staging/production.

## Зависимости

- Задача 02.

## Что сделать

1. Создать Strapi-приложение:

```bash
cd apps
pnpm create strapi-app@latest cms
```

Во время настройки выбрать:

```text
TypeScript: yes
Database: PostgreSQL для production-like setup
```

2. Настроить `.env.example` в `apps/cms`:

```bash
HOST=0.0.0.0
PORT=1337
APP_KEYS=to_be_generated
API_TOKEN_SALT=to_be_generated
ADMIN_JWT_SECRET=to_be_generated
TRANSFER_TOKEN_SALT=to_be_generated
JWT_SECRET=to_be_generated

DATABASE_CLIENT=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=avenir_cms
DATABASE_USERNAME=avenir
DATABASE_PASSWORD=avenir
DATABASE_SSL=false

CLIENT_URL=http://localhost:3000
PREVIEW_SECRET=local_preview_secret
```

3. Создать local Postgres через Docker Compose:

```yaml
services:
  postgres:
    image: postgres:16
    environment:
      POSTGRES_DB: avenir_cms
      POSTGRES_USER: avenir
      POSTGRES_PASSWORD: avenir
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

4. Убедиться, что Strapi запускается:

```bash
cd apps/cms
pnpm develop
```

5. Создать первого admin user локально.

6. Добавить в `apps/cms/README.md` инструкции:

```text
- как запустить CMS;
- как создать admin;
- какие env нужны;
- как сбросить локальную БД;
- как перенести schema changes.
```

## Минимальная production-конфигурация

- PostgreSQL, не SQLite.
- Все секреты через env.
- Админка закрыта сильным паролем и желательно ограничена на уровне firewall/VPN/IP allowlist.
- Uploads не должны жить только внутри ephemeral container.

## Критерии приёмки

- `apps/cms` запускается локально.
- Strapi admin доступен на `http://localhost:1337/admin`.
- CMS подключается к PostgreSQL.
- Все секреты вынесены в `.env`, в git только `.env.example`.
- В репозитории нет SQLite database dump.

## Риски

- SQLite удобен для старта, но создаёт проблемы при production-подготовке и миграции данных.
- Если не зафиксировать env сразу, staging/production будут собираться вручную и с ошибками.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
