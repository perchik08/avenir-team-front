# Задача 03. Поднять Next.js App Router приложение

## Цель

Создать новое приложение `apps/web` на Next.js App Router и подготовить основу для переноса текущего сайта.

## Зависимости

- Задача 02.

## Что сделать

1. Создать приложение:

```bash
cd apps
pnpm create next-app web --ts --eslint --app --src-dir --import-alias "@/*"
```

2. Установить зависимости, которые реально нужны после переноса:

```bash
cd apps/web
pnpm add motion react-icons @yandex/smart-captcha qs zod clsx
pnpm add -D @types/qs
```

3. Настроить `next.config.ts`:

```ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '1337',
        pathname: '/uploads/**',
      },
      // Production media host добавить в задаче 11.
    ],
  },
}

export default nextConfig
```

4. Создать базовые директории:

```text
apps/web/src/app/
apps/web/src/components/
apps/web/src/features/
apps/web/src/lib/
apps/web/src/styles/
apps/web/src/types/
```

5. Создать route skeleton:

```text
src/app/page.tsx
src/app/about/page.tsx
src/app/team/page.tsx
src/app/team/[slug]/page.tsx
src/app/services/commercial/page.tsx
src/app/services/websites/page.tsx
src/app/services/mobile/page.tsx
src/app/services/vk-mini-apps/page.tsx
src/app/terms/page.tsx
src/app/privacy/page.tsx
src/app/cases/page.tsx
src/app/cases/[slug]/page.tsx
src/app/blog/page.tsx
src/app/blog/[slug]/page.tsx
src/app/not-found.tsx
```

6. Перенести глобальные стили:

```text
old src/index.css -> apps/web/src/app/globals.css
old src/App.css   -> apps/web/src/styles/legacy-app.css, если нужен временный слой
```

7. Удалить концепции CRA/React Router из нового приложения:

- не использовать `BrowserRouter`;
- заменить `react-router-dom` на `next/link` и `next/navigation`;
- не использовать клиентский SEO-компонент для title/description;
- SEO делать через `metadata` и `generateMetadata`.

## Минимальный smoke test

```bash
cd apps/web
pnpm dev
```

Проверить:

- `/` открывается;
- `/about` открывается;
- `/cases` пока показывает placeholder;
- `/blog` пока показывает placeholder;
- нет ошибок hydration.

## Критерии приёмки

- `apps/web` создан и запускается.
- Используется App Router.
- Есть skeleton всех целевых маршрутов.
- Глобальные стили подключены через `app/globals.css`.
- В новом приложении нет `BrowserRouter`.

## Риски

- Некоторые старые компоненты используют `window`, `document`, `IntersectionObserver`, `useEffect`. Их нужно переносить как Client Components через `'use client'`.
- Анимации `motion` нельзя бездумно оставлять в Server Components.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
