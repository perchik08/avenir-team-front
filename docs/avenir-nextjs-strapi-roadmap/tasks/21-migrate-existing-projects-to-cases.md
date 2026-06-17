# Задача 21. Мигрировать текущие `PROJECTS` в Strapi как `Case`

## Цель

Перенести текущие проекты из `src/data/projects.js` в Strapi `Case`, заменить numeric IDs на slug и подготовить редиректы со старых URL.

## Зависимости

- Задачи 09, 11, 12, 15.

## Исходные данные

Текущий массив `PROJECTS` содержит поля:

```text
id
name
image
links
description
task
goal
result
```

Новая модель `Case` ожидает:

```text
title
slug
description
coverImage
tags
content
clientName
industry
projectType
date
links
gallery
seo
legacyProjectId
```

## Mapping

| Старое поле | Новое поле |
|---|---|
| `id` | `legacyProjectId` |
| `name` | `title` |
| generated from `name` | `slug` |
| `image` | `coverImage` |
| `links` | `links` component |
| `description` | `description` |
| `task`, `goal`, `result` | `content` rich text blocks |

## Что сделать

1. Создать migration source file:

```text
scripts/legacy-projects.json
```

2. Сформировать slug для каждого проекта:

```text
Winbi -> winbi
Pinme -> pinme
Гата -> gata или gata-platform
Тенис -> tennis-courts-booking
```

Кириллицу транслитерировать вручную или через проверенный helper. Не оставлять кириллицу в slug.

3. Создать migration script:

```text
scripts/migrate-projects-to-cases.ts
```

4. Script должен:

- прочитать legacy data;
- создать/обновить теги;
- загрузить изображения или сопоставить их вручную через media library;
- создать Case entries;
- заполнить `legacyProjectId`;
- не создавать дубликаты при повторном запуске.

5. Сформировать `redirects` mapping:

```ts
export const LEGACY_PROJECT_REDIRECTS = {
  '1': 'winbi',
  '2': 'pinme',
  '3': 'gata-platform',
}
```

6. В `next.config.ts` добавить redirects:

```ts
async redirects() {
  return [
    { source: '/projects', destination: '/cases', permanent: true },
    { source: '/projects/1', destination: '/cases/winbi', permanent: true },
  ]
}
```

Для большого количества лучше сгенерировать redirects из отдельного файла.

7. Проверить, что в карточках больше не используется `/projects/:id`.

## Критерии приёмки

- Все текущие проекты перенесены в Strapi как опубликованные или черновики Case.
- У каждого кейса есть уникальный slug.
- У каждого мигрированного кейса заполнен `legacyProjectId`.
- `/projects` редиректит на `/cases`.
- `/projects/:id` редиректит на правильный `/cases/:slug`.
- На `/cases` отображаются мигрированные кейсы.

## Риски

- Автоматическая транслитерация может дать плохие slug. Slug лучше проверить вручную перед публикацией.
- Не все legacy projects имеют images. Frontend fallback обязателен.
- Некоторые ссылки в legacy data равны `#`; такие ссылки не нужно переносить как реальные external links.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
