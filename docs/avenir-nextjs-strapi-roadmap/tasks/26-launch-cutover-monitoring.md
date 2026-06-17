# Задача 26. Выполнить production launch, cutover и мониторинг

## Цель

Безопасно заменить старую версию сайта новой Next.js + Strapi платформой и проверить, что публичные страницы, CMS, SEO и редиректы работают.

## Зависимости

- Задачи 01–25.

## Pre-launch checklist

### Content

- Есть минимум 1 опубликованная статья.
- Есть минимум 3 опубликованных кейса или перенесены legacy projects.
- Все published entries имеют slug.
- Все published entries имеют SEO fallback.
- Все images отображаются.

### Technical

- Production env заполнены.
- Strapi production доступен.
- Next.js production получает данные из Strapi.
- Revalidation webhook работает.
- Preview работает только с secret.
- Backups настроены.
- CI green.

### SEO

- `/sitemap.xml` открывается.
- `/robots.txt` открывается.
- `/blog` в sitemap.
- `/cases` в sitemap.
- Published articles/cases в sitemap.
- `/projects` редиректит на `/cases`.
- `/projects/:id` редиректит на правильные case URLs.

## Launch steps

1. Сделать backup текущего production состояния.
2. Сделать backup Strapi production DB, если там уже есть данные.
3. Деплой Strapi production.
4. Проверить Strapi health.
5. Деплой Next.js production.
6. Проверить smoke routes:

```text
/
/about
/team
/services/websites
/cases
/cases/[slug]
/blog
/blog/[slug]
/terms
/privacy
/sitemap.xml
/robots.txt
```

7. Проверить redirects:

```text
/projects
/projects/1
/projects/2
```

8. Проверить публикацию тестового draft на staging, затем production, если допустимо.
9. Проверить logs и errors.
10. Сообщить команде, что редакторский workflow активен.

## Monitoring после запуска

В первые 24–72 часа проверять:

- 500 errors в Next.js;
- 404 по старым URL;
- Strapi logs;
- webhook failures;
- image loading errors;
- sitemap availability;
- Core Web Vitals, если подключена аналитика.

## Rollback plan

Frontend:

- вернуть предыдущий Vercel deployment или предыдущий Docker image.

CMS:

- если проблема в frontend — CMS не откатывать;
- если проблема в schema/data — restore backup или rollback image по runbook.

DNS:

- если менялись домены, сохранить предыдущие DNS/proxy настройки до окончания стабилизации.

## Критерии приёмки

- Новый сайт доступен на production domain.
- CMS доступна на production CMS domain.
- Блог и кейсы открываются.
- Публикация из Strapi обновляет Next.js.
- Старые `/projects` URL не ломаются.
- В течение первого мониторингового окна нет критичных ошибок.

## Риски

- Без карты редиректов можно потерять трафик и внешние ссылки.
- Без backup rollback Strapi будет рискованным.
- Без мониторинга webhook failures редакторы могут думать, что публикация не работает.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
