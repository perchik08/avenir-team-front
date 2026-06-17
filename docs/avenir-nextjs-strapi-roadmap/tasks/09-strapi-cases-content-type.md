# Задача 09. Создать content type `Case` для раздела кейсов

## Цель

Создать модель кейса, которая закрывает требования `/cases` и `/cases/[slug]`: карточки, поиск, фильтрация по тегам, уникальный URL, SEO и подробный контент.

## Зависимости

- Задачи 06–07.

## Collection Type: `Case`

Поля:

| Поле | Тип | Правила |
|---|---|---|
| `title` | Text | required |
| `slug` | UID | based on `title`, unique, required |
| `description` | Text | required, 1–3 предложения |
| `coverImage` | Media | single image, optional with frontend fallback |
| `tags` | Relation | many-to-many with `Tag` |
| `content` | Rich Text Blocks | required |
| `clientName` | Text | optional |
| `industry` | Text или Relation | optional |
| `projectType` | Text | optional |
| `date` | Date | optional |
| `links` | Component `shared.link`, repeatable | optional |
| `gallery` | Media | multiple images, optional |
| `seo` | Component `shared.seo` | optional |
| `isFeatured` | Boolean | default false |
| `legacyProjectId` | Number | optional; нужен для редиректов со старых `/projects/:id` |

## Slug rules

Slug должен:

- быть уникальным;
- использоваться в `/cases/[slug]`;
- быть человекочитаемым;
- состоять из латинских букв, цифр и дефисов;
- не содержать пробелов, кириллицы и спецсимволов.

## API fields для `/cases`

```text
title
slug
description
coverImage
tags.title
tags.slug
clientName
industry
projectType
date
isFeatured
```

## API fields для `/cases/[slug]`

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
```

## Что сделать

1. Создать `Case` в Strapi.
2. Включить Draft & Publish для `Case`.
3. Добавить поля из таблицы.
4. Связать `Case` с `Tag`.
5. Создать тестовые кейсы:

```text
- sales-automation-b2b
- logistics-dashboard
- finance-analytics
```

6. Убедиться, что список тегов можно получить из самих опубликованных кейсов.
7. Проверить API:

```bash
curl "$STRAPI_URL/api/cases?populate=*"
```

## Важный UX-контекст

На frontend у кейсов должны быть:

- breadcrumb;
- поиск по title/description/tags;
- фильтрация по тегу;
- тег `Все` как UI-only, не хранится в CMS;
- пустые состояния;
- fallback-изображение;
- адаптивная сетка 3–4 / 2 / 1 карточка.

## Критерии приёмки

- В Strapi можно создать, опубликовать и снять с публикации кейс.
- Кейс имеет slug и открывается через API.
- Теги связаны с кейсами и могут использоваться для фильтрации.
- Есть поле `legacyProjectId` для будущих редиректов.

## Риски

- Если оставить старые numeric `id` как публичные URL, новые требования по slug не будут выполнены.
- Если теги хранить строками, автоматический общий список тегов будет менее надёжным.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
