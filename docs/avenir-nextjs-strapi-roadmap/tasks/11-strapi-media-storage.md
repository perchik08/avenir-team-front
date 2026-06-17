# Задача 11. Настроить media storage и работу изображений

## Цель

Обеспечить стабильную загрузку и отдачу изображений для статей и кейсов: обложки, изображения внутри контента, галереи и OG images.

## Зависимости

- Задачи 06–10.

## Рекомендованная стратегия

### Local development

Использовать локальные uploads Strapi:

```text
apps/cms/public/uploads
```

### Staging/Production

Использовать S3-compatible object storage:

```text
Yandex Object Storage / Selectel S3 / Timeweb Cloud S3 / AWS S3 / другой совместимый provider
```

Не хранить production media только внутри Docker container без persistent volume и backup.

## Что сделать

1. Выбрать provider для production media.
2. Установить upload provider для Strapi, совместимый с выбранным storage.
3. Добавить env:

```bash
S3_ENDPOINT=
S3_REGION=
S3_BUCKET=
S3_ACCESS_KEY_ID=
S3_SECRET_ACCESS_KEY=
S3_PUBLIC_URL=
```

4. Настроить `next.config.ts` для remote images:

```ts
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.example.com', pathname: '/**' },
      { protocol: 'https', hostname: 'cms.example.com', pathname: '/uploads/**' },
    ],
  },
}
```

5. Создать fallback image:

```text
apps/web/public/images/fallback-case-cover.jpg
apps/web/public/images/fallback-blog-cover.jpg
```

6. Определить image sizes:

```text
case card: 640x420
case detail cover: 1440x720
blog card: 640x420
blog detail cover: 1440x720
OG image: 1200x630
```

7. Добавить frontend helper:

```ts
export function getStrapiMediaUrl(path?: string | null): string | null {
  if (!path) return null
  if (path.startsWith('http')) return path
  return `${process.env.STRAPI_URL}${path}`
}
```

## Критерии приёмки

- Обложка статьи и кейса загружается в Strapi и отображается в Next.js.
- Изображения работают локально и в staging.
- Есть fallback для кейса/статьи без изображения.
- Production media не теряются при redeploy контейнера.
- Next Image не блокирует домен CMS/CDN.

## Риски

- Локальные uploads в контейнере без volume исчезнут после пересборки.
- Большие изображения без оптимизации ухудшат LCP.
- Если не настроить remotePatterns, `next/image` не сможет отрисовать CMS-изображения.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
