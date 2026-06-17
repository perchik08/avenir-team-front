# Задача 13. Реализовать renderer rich text и содержание статьи

## Цель

Научить Next.js отображать rich content из Strapi для статей и кейсов: заголовки, абзацы, списки, ссылки, изображения, цитаты, таблицы, code/info blocks и формировать Table of Contents для статей.

## Зависимости

- Задачи 08–12.

## Требования

Блог должен поддерживать:

- заголовки разных уровней;
- абзацы;
- выделение текста;
- изображения и подписи;
- внутренние/внешние ссылки;
- списки;
- цитаты;
- таблицы;
- примеры;
- информационные блоки;
- содержание по разделам с переходами.

Кейсы должны поддерживать:

- описание клиента;
- исходную ситуацию;
- задачу;
- что было сделано;
- инструменты;
- этапы;
- результат;
- скриншоты;
- выводы;
- CTA.

## Целевая структура

```text
apps/web/src/components/rich-text/
  RichTextRenderer.tsx
  TableOfContents.tsx
  richTextAnchors.ts
  richTextTypes.ts
  blocks/
    Paragraph.tsx
    Heading.tsx
    ImageBlock.tsx
    Quote.tsx
    Table.tsx
    InfoBox.tsx
    CtaBlock.tsx
```

## Что сделать

1. Получить пример JSON из Strapi Rich Text Blocks.
2. Описать TypeScript-типы только для используемых block types.
3. Реализовать renderer:

```tsx
export function RichTextRenderer({ content }: { content: RichTextNode[] }) {
  return (
    <div className="rich-text">
      {content.map((node, index) => renderNode(node, index))}
    </div>
  )
}
```

4. Для заголовков `h2/h3` генерировать id:

```ts
export function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9а-яё\s-]/gi, '')
    .replace(/\s+/g, '-')
}
```

5. Сделать TOC extractor:

```ts
export type TocItem = {
  id: string
  title: string
  level: 2 | 3
}
```

6. Реализовать `TableOfContents`:

- desktop: sticky aside или блок над статьёй;
- mobile: collapsible;
- клик скроллит к heading;
- если headings нет — блок не показывать.

7. Для внешних ссылок:

```tsx
<a href={url} target="_blank" rel="noopener noreferrer">
```

8. Для внутренних ссылок использовать `next/link`, если URL начинается с `/`.

9. Если Strapi Blocks не закрывает кастомные info/CTA/table needs, завести dynamic zone-компоненты и расширить renderer.

## Критерии приёмки

- Статья рендерится без `dangerouslySetInnerHTML`.
- Содержание формируется из заголовков статьи.
- Переход по пункту содержания работает.
- Содержание можно свернуть/развернуть на mobile.
- Изображения из CMS отображаются через `next/image` или безопасный fallback.
- Кейсы и статьи используют общий renderer, но могут иметь разные layout wrappers.

## Риски

- Сырой HTML из CMS повышает XSS-риск. Для MVP лучше рендерить структурированный JSON.
- Если heading id генерируется на клиенте и сервере по-разному, будут проблемы с hydration и anchor links.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
