# Задача 07. Создать общие модели Strapi: Author, Tag, SEO, Link, CTA

## Цель

Создать переиспользуемые модели, которые нужны и блогу, и кейсам: авторы, теги, SEO-поля, ссылки, CTA и базовые компоненты rich content.

## Зависимости

- Задача 06.

## Модели

### Collection Type: `Author`

Поля:

| Поле | Тип | Правила |
|---|---|---|
| `name` | Text | required |
| `slug` | UID | based on `name`, unique, required |
| `position` | Text | optional |
| `bio` | Text | optional |
| `avatar` | Media | single image, optional |
| `email` | Email | private или не отдавать во frontend |
| `isActive` | Boolean | default true |

### Collection Type: `Tag`

Поля:

| Поле | Тип | Правила |
|---|---|---|
| `title` | Text | required, unique |
| `slug` | UID | based on `title`, unique, required |
| `scope` | Enumeration | `blog`, `case`, `shared`; default `shared` |
| `description` | Text | optional |

### Component: `shared.seo`

Поля:

| Поле | Тип | Правила |
|---|---|---|
| `metaTitle` | Text | max 70 желательно |
| `metaDescription` | Text | max 160 желательно |
| `canonicalUrl` | Text | optional |
| `ogImage` | Media | single image |
| `noindex` | Boolean | default false |

### Component: `shared.link`

Поля:

| Поле | Тип | Правила |
|---|---|---|
| `label` | Text | required |
| `url` | Text | required |
| `isExternal` | Boolean | default true |

### Component: `shared.cta`

Поля:

| Поле | Тип | Правила |
|---|---|---|
| `title` | Text | required |
| `description` | Text | optional |
| `buttonLabel` | Text | optional |
| `buttonUrl` | Text | optional |

## Что сделать

1. Создать модели через Strapi Content-Type Builder или schema files.
2. Включить Draft & Publish только там, где это нужно для collection types. Для `Author` и `Tag` обычно не обязательно.
3. Настроить display field:

```text
Author -> name
Tag    -> title
```

4. Проверить, что slug не допускает кириллицу и пробелы. Если Strapi UID не закрывает все правила, добавить validation/lifecycle.

5. Создать тестовые записи:

```text
Author: Avenir Team
Tags: CRM, Автоматизация, BI, Финансы, Продажи, Логистика
```

## Критерии приёмки

- В CMS есть Author и Tag.
- Есть reusable SEO component.
- Есть reusable Link и CTA components.
- Теги можно связать с Article и Case в следующих задачах.
- Slug уникален.

## Риски

- Если сделать теги просто массивом строк в статьях/кейсах, потом будет сложнее строить фильтры, страницы тегов и аналитику.
- Если SEO-поля не вынести в компонент, модели Article/Case начнут расходиться.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
