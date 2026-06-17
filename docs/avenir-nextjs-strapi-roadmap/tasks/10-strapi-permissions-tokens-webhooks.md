# Задача 10. Настроить Strapi permissions, API tokens и webhooks

## Цель

Сделать безопасную интеграцию Strapi → Next.js: frontend получает только опубликованный контент, CMS может уведомлять Next.js об изменениях, а секреты не попадают в клиентский bundle.

## Зависимости

- Задачи 06–09.

## Что настроить

### 1. API Token для Next.js

Создать Strapi API token:

```text
Name: nextjs-web-readonly
Type: Read-only
Scope: Article, Case, Author, Tag, Upload files read
```

В `apps/web/.env.local`:

```bash
STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=...
```

Важно: использовать токен только в Server Components, Route Handlers или server-side functions. Не передавать его в Client Components.

### 2. Public permissions

Для MVP предпочтительно не открывать public role широко. Использовать server-side запросы из Next.js с read-only токеном.

Если требуется публичный unauthenticated API, открыть только:

```text
Article: find, findOne
Case: find, findOne
Author: find, findOne
Tag: find, findOne
Upload: read
```

Но это менее контролируемо, чем server-side token.

### 3. Webhook для revalidation

В Strapi создать webhook:

```text
Name: nextjs-revalidate
URL: https://<site>/api/revalidate
Headers:
  x-revalidation-secret: <REVALIDATION_SECRET>
Events:
  entry.create
  entry.update
  entry.delete
  entry.publish
  entry.unpublish
```

На стороне Next.js endpoint реализуется в задаче 20.

### 4. Preview secret

В Strapi env:

```bash
CLIENT_URL=http://localhost:3000
PREVIEW_SECRET=...
```

Preview URLs настроить после задачи 20.

## Проверки безопасности

- API token не начинается с `NEXT_PUBLIC_`.
- Endpoint revalidate проверяет secret.
- Preview endpoint проверяет secret.
- В Client Components нет `process.env.STRAPI_API_TOKEN`.
- В репозитории нет `.env`.

## Критерии приёмки

- Next.js может получать опубликованный контент через read-only token.
- Черновики не доступны обычному публичному запросу.
- В Strapi создан webhook на revalidation endpoint.
- Все секреты описаны в `.env.example`.

## Риски

- Если открыть public role слишком широко, CMS API станет лишней поверхностью атаки.
- Если webhook не проверяет secret, любой сможет сбрасывать cache/revalidate.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
