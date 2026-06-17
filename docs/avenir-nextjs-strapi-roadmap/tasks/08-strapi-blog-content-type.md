# Задача 08. Создать content type `Article` для блога

## Цель

Создать модель статьи, которая закрывает требования блога: карточка в списке, отдельная страница, автор, дата публикации, содержание, rich content, ссылки, связанные статьи и категоризация.

## Зависимости

- Задачи 06–07.

## Collection Type: `Article`

Поля:

| Поле | Тип | Правила |
|---|---|---|
| `title` | Text | required |
| `slug` | UID | based on `title`, unique, required |
| `excerpt` | Text | optional, max ~300 |
| `coverImage` | Media | single image, optional but recommended |
| `author` | Relation | many-to-one `Article` -> `Author`, required |
| `publishedAtDisplay` | Date | optional; для ручной даты публикации, если нужна |
| `content` | Rich Text Blocks | required |
| `additionalLinks` | Component `shared.link`, repeatable | optional |
| `relatedArticles` | Relation | many-to-many self relation | optional |
| `tags` | Relation | many-to-many with `Tag` |
| `category` | Text или Relation | optional for MVP |
| `seo` | Component `shared.seo` | optional |
| `isFeatured` | Boolean | default false |

## Почему Rich Text Blocks

Требования статьи включают абзацы, заголовки, выделения, изображения, ссылки, списки, цитаты, таблицы, примеры и информационные блоки. Для MVP использовать Strapi Rich Text Blocks. Если позже понадобятся сложные кастомные блоки, расширить модель dynamic zone-компонентами.

## Draft & Publish

Включить Draft & Publish для `Article`, чтобы автор мог:

- сохранить черновик;
- посмотреть preview;
- опубликовать;
- снять с публикации.

## Slug rules

Slug должен:

- быть уникальным;
- состоять из латиницы, цифр и дефисов;
- не содержать пробелов, кириллицы и спецсимволов.

Если штатная UID-валидация Strapi недостаточна, добавить lifecycle validation.

## API fields для списка статей

Для `/blog` фронтенду нужны:

```text
title
slug
excerpt
coverImage
author.name
author.slug
publishedAt
tags.title
tags.slug
seo
```

## API fields для страницы статьи

Для `/blog/[slug]` нужны:

```text
title
slug
excerpt
coverImage
author
publishedAt
content
additionalLinks
relatedArticles
relatedArticles.coverImage
relatedArticles.tags
seo
tags
```

## Что сделать

1. Создать `Article` в Strapi.
2. Добавить все поля из таблицы.
3. Включить Draft & Publish.
4. Настроить relation к `Author` и `Tag`.
5. Создать 2 тестовые статьи:

```text
- published article
- draft article
```

6. Проверить REST API вручную:

```bash
curl "$STRAPI_URL/api/articles?populate=*"
```

7. Проверить, что draft article не отдаётся публичному API без preview/специального режима.

## Критерии приёмки

- Автор может создать, отредактировать и опубликовать статью в Strapi.
- Статья содержит title, slug, author, date, cover, content, tags, related articles и SEO.
- Опубликованная статья доступна через API.
- Черновик не попадает в обычный публичный список.

## Риски

- Если content хранить Markdown-строкой, сложнее безопасно рендерить таблицы, изображения и кастомные блоки.
- Если relatedArticles сделать автоматическими сразу, scope MVP вырастет. Для первого этапа связь должна быть ручной.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
