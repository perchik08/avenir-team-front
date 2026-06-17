# Задача 04. Перенести layout, header, footer и навигацию

## Цель

Собрать стабильный общий layout для Next.js-приложения и заменить React Router-навигацию на Next.js-навигацию.

## Зависимости

- Задача 03.

## Что перенести из текущего проекта

- `src/components/Header/Header.jsx`
- logo assets
- footer/content из `src/data/homeLanding.js`
- CTA `Оценить проект`
- якорную навигацию по главной странице

## Целевая структура

```text
apps/web/src/components/layout/
  SiteHeader.tsx
  SiteFooter.tsx
  SiteShell.tsx
  MainNav.tsx
apps/web/src/components/ui/
  Button.tsx
  Container.tsx
```

## Что сделать

1. Создать `SiteShell`:

```tsx
import { ReactNode } from 'react'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  )
}
```

2. В `app/layout.tsx` подключить shell и metadata defaults:

```tsx
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://avenir-team.ru'),
  title: {
    default: 'Авенир — Заказная разработка под ваш бизнес',
    template: '%s — Авенир',
  },
  description: 'Заказная разработка под ваш бизнес: сайты, мобильные приложения, VK Mini Apps, коммерческая разработка.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
```

3. Переписать Header:

- `Link` из `react-router-dom` заменить на `next/link`;
- маршруты `/cases` и `/blog` добавить в основное меню;
- для якорей на главной использовать обычные `<a href="/#about">` или `<Link href="/#about">`;
- активные hash-секции оставить только в Client Component.

4. Разделить header на серверную и клиентскую части:

```text
SiteHeader.tsx          # серверный wrapper
HeaderActiveNav.tsx     # 'use client', отслеживание activeId
```

5. Проверить мобильное меню, если оно будет добавляться.

## Навигация MVP

```ts
export const NAV_ITEMS = [
  { label: 'О нас', href: '/#about' },
  { label: 'Преимущества', href: '/#advantages' },
  { label: 'Кейсы', href: '/cases' },
  { label: 'Блог', href: '/blog' },
  { label: 'Команда', href: '/team' },
  { label: 'Контакты', href: '/#contacts' },
]
```

## Критерии приёмки

- Header работает на всех страницах Next.js.
- Логотип ведёт на `/`.
- `/cases` и `/blog` доступны из меню.
- CTA ведёт на форму заявки.
- Нет импортов `react-router-dom` в `apps/web`.

## Риски

- Если оставить старую активную логику header без проверки пути, на страницах `/blog` и `/cases` активная секция может определяться неправильно.
- Если весь header сделать Client Component, потеряется часть преимуществ серверного рендера без необходимости.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
