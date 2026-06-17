# Задача 27. Сформировать post-launch backlog

## Цель

Зафиксировать развитие после MVP, чтобы не расширять первый релиз бесконтрольно, но иметь понятный план улучшений.

## Зависимости

- Задачи 01–26.

## Backlog после запуска

### 1. Расширенный поиск

Когда статей/кейсов станет много:

- server-side search;
- поиск по содержимому статей;
- индексация в Meilisearch/Algolia/Typesense или Postgres full-text;
- query params в URL: `/cases?tag=crm&q=sales`.

### 2. Страницы тегов и категорий

```text
/blog/tags/[slug]
/cases/tags/[slug]
/blog/categories/[slug]
```

### 3. Автоматические рекомендации

- related by tags;
- related by category;
- popular content;
- recently updated.

Не делать в MVP, потому что требования первого этапа допускают фиксированный набор связанных материалов.

### 4. Analytics

- просмотры статей;
- клики по TOC;
- клики по related articles;
- поисковые запросы по кейсам;
- фильтры по тегам.

### 5. Контентный preview лучше

- visual preview внутри Strapi;
- preview для разных viewport;
- warning о пустых SEO fields.

### 6. Роли и workflow

- Author -> Draft only;
- Editor -> Publish;
- Admin -> CMS settings;
- approval flow.

### 7. Команда и статические страницы через CMS

После стабилизации блога/кейсов можно перенести:

```text
Team
About
Services
Reviews
FAQ
```

Но это отдельный scope, не часть запуска блога и кейсов.

### 8. Internationalization

Если понадобится:

```text
/ru/blog/[slug]
/en/blog/[slug]
```

Нужно отдельное архитектурное решение, потому что меняется CMS schema и routing.

### 9. Performance

- image optimization audit;
- font loading audit;
- reduce animation cost;
- cache strategy;
- CDN for media.

### 10. Content governance

- naming conventions;
- tag dictionary;
- SEO checklist;
- quarterly content audit;
- broken links check.

## Критерии приёмки

- Backlog согласован с командой.
- Каждая идея помечена как post-launch, а не MVP blocker.
- Есть приоритеты P1/P2/P3.

## Риски

- Если post-launch задачи попадут в MVP, релиз может затянуться.
- Если не выделить governance, CMS со временем станет хаотичной.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
