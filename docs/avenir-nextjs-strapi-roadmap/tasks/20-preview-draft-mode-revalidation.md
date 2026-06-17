# Задача 20. Настроить preview, draft mode и revalidation

## Цель

Сделать редакторский workflow: автор видит черновик из Strapi до публикации, а после публикации Next.js обновляет страницы без полного ручного redeploy.

## Зависимости

- Задачи 10, 14–19.

## Часть 1. Draft mode для preview

Создать endpoint:

```text
apps/web/src/app/api/preview/route.ts
```

Логика:

1. Получить query params:

```text
secret
collection=articles|cases
slug
```

2. Проверить `secret === process.env.PREVIEW_SECRET`.
3. Проверить, что запись существует в Strapi, включая draft mode / preview query.
4. Включить Next.js draft mode.
5. Redirect на `/blog/[slug]` или `/cases/[slug]`.

Псевдокод:

```ts
import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const secret = url.searchParams.get('secret')
  const collection = url.searchParams.get('collection')
  const slug = url.searchParams.get('slug')

  if (secret !== process.env.PREVIEW_SECRET || !collection || !slug) {
    return new Response('Invalid preview request', { status: 401 })
  }

  const draft = await draftMode()
  draft.enable()

  redirect(collection === 'cases' ? `/cases/${slug}` : `/blog/${slug}`)
}
```

## Часть 2. Preview URLs в Strapi

В Strapi настроить preview URL templates:

```text
Article: {CLIENT_URL}/api/preview?secret={PREVIEW_SECRET}&collection=articles&slug={slug}
Case:    {CLIENT_URL}/api/preview?secret={PREVIEW_SECRET}&collection=cases&slug={slug}
```

## Часть 3. Revalidation endpoint

Создать endpoint:

```text
apps/web/src/app/api/revalidate/route.ts
```

Логика:

1. Проверить header `x-revalidation-secret`.
2. Прочитать payload Strapi webhook.
3. Определить collection/model:

```text
article -> revalidateTag('articles'), revalidateTag(`article:${slug}`)
case    -> revalidateTag('cases'), revalidateTag(`case:${slug}`)
```

4. Также revalidate sitemap-related data.

Пример:

```ts
import { revalidateTag } from 'next/cache'

export async function POST(request: Request) {
  if (request.headers.get('x-revalidation-secret') !== process.env.REVALIDATION_SECRET) {
    return Response.json({ ok: false }, { status: 401 })
  }

  const body = await request.json()
  const model = body?.model

  if (model === 'article') {
    revalidateTag('articles')
  }

  if (model === 'case') {
    revalidateTag('cases')
  }

  revalidateTag('sitemap')
  return Response.json({ ok: true })
}
```

## Часть 4. Query cache tags

В `strapiFetch` добавить tags:

```text
getPublishedArticles -> ['articles']
getArticleBySlug     -> ['articles', `article:${slug}`]
getPublishedCases    -> ['cases']
getCaseBySlug        -> ['cases', `case:${slug}`]
sitemap queries      -> ['sitemap']
```

## Критерии приёмки

- Из Strapi можно открыть preview черновика статьи.
- Из Strapi можно открыть preview черновика кейса.
- Публикация статьи обновляет `/blog` и `/blog/[slug]`.
- Публикация кейса обновляет `/cases` и `/cases/[slug]`.
- Revalidation endpoint защищён секретом.
- Без валидного секрета preview и revalidation не работают.

## Риски

- Payload webhook в Strapi может не содержать все связи/slug в нужном виде. В этом случае endpoint должен делать дополнительный запрос в Strapi по document id или revalidate весь collection tag.
- Preview нельзя открывать без секретов, иначе черновики могут стать публичными.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
