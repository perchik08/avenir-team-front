# Задача 05. Перенести landing, service pages, team и legal pages в Next.js

## Цель

Перенести существующий публичный сайт в Next.js до подключения реального контента из Strapi, чтобы миграция CMS не блокировала перенос UI.

## Зависимости

- Задачи 03–04.

## Страницы для переноса

```text
/                         # landing
/about                    # о компании
/team                     # команда
/team/[slug]              # портфолио участника, если оставляем
/services/commercial
/services/websites
/services/mobile
/services/vk-mini-apps
/terms
/privacy
```

## Что сделать

1. Перенести landing-блоки:

```text
old src/components/Hero        -> apps/web/src/features/home/Hero
old src/components/Block2..13  -> apps/web/src/features/home/sections
old src/data/homeLanding.js    -> apps/web/src/features/home/content.ts
```

2. Для компонентов с анимациями добавить `'use client'` только там, где нужен browser API.

3. Заменить все импорты картинок на Next-совместимые:

- локальные изображения импортировать из `public` или через static imports;
- декоративным изображениям оставить `alt=""`;
- содержательным изображениям задать нормальный `alt`.

4. Перенести service pages:

```text
CommercialDevelopmentPage.jsx -> app/services/commercial/page.tsx
WebsitesPage.jsx              -> app/services/websites/page.tsx
MobileDevelopmentPage.jsx     -> app/services/mobile/page.tsx
VkMiniAppsPage.jsx            -> app/services/vk-mini-apps/page.tsx
```

5. Перенести legal pages:

```text
TermsPage.jsx   -> app/terms/page.tsx
PrivacyPage.jsx -> app/privacy/page.tsx
```

6. Команду можно временно оставить статической:

```text
old src/data/team.js -> apps/web/src/features/team/team.static.ts
```

CMS для команды не входит в MVP блога/кейсов. Не расширять scope без отдельного решения.

7. Проверить scroll-to-top:

- глобальный компонент `ScrollToTop` из React Router больше не нужен;
- для page transition можно использовать `next/navigation`, но для MVP лучше не усложнять.

## Критерии приёмки

- Все текущие публичные страницы открываются в Next.js.
- Визуально страницы не деградировали относительно текущего сайта.
- Старые route paths сохранены, кроме будущего `/projects` → `/cases`.
- Нет ошибок в build.
- Нет критичных hydration warnings.

## Риски

- Массовый перенос CSS может привести к конфликтам классов. Лучше оставить старые BEM-классы на первом этапе и рефакторить позже.
- Текущий проект смешивает JS и TS. В Next.js лучше постепенно типизировать, не блокируя миграцию.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
