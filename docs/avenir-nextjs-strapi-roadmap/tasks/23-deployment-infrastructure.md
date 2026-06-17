# Задача 23. Подготовить production infrastructure и deployment runbook

## Цель

Развернуть Next.js frontend и Strapi CMS так, чтобы контент сохранялся между релизами, CMS была защищена, а сайт обновлялся после публикаций.

## Зависимости

- Задачи 06–22.

## Рекомендованная схема

```text
Frontend:
  apps/web -> Vercel или Node-хостинг с Next.js

CMS:
  apps/cms -> VPS/Docker
  PostgreSQL -> managed DB или Docker volume с backup
  Media -> S3-compatible storage
  Reverse proxy -> Nginx/Caddy
  TLS -> Let's Encrypt
```

## Домены

```text
https://avenir-team.ru          # Next.js site
https://cms.avenir-team.ru      # Strapi admin/API
```

## Docker Compose для Strapi production

```yaml
services:
  cms:
    build: ./apps/cms
    restart: unless-stopped
    env_file:
      - ./apps/cms/.env.production
    ports:
      - "1337:1337"
    depends_on:
      - postgres

  postgres:
    image: postgres:16
    restart: unless-stopped
    environment:
      POSTGRES_DB: ${DATABASE_NAME}
      POSTGRES_USER: ${DATABASE_USERNAME}
      POSTGRES_PASSWORD: ${DATABASE_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

Если media остаётся local-only, добавить uploads volume:

```yaml
volumes:
  cms_uploads:
```

Но production-рекомендация — S3-compatible storage.

## Nginx proxy пример

```nginx
server {
  server_name cms.avenir-team.ru;

  location / {
    proxy_pass http://127.0.0.1:1337;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

## Production env для Next.js

```bash
NEXT_PUBLIC_SITE_URL=https://avenir-team.ru
STRAPI_URL=https://cms.avenir-team.ru
STRAPI_API_TOKEN=...
REVALIDATION_SECRET=...
PREVIEW_SECRET=...
```

## Production env для Strapi

```bash
NODE_ENV=production
HOST=0.0.0.0
PORT=1337
APP_KEYS=...
API_TOKEN_SALT=...
ADMIN_JWT_SECRET=...
TRANSFER_TOKEN_SALT=...
JWT_SECRET=...
DATABASE_CLIENT=postgres
DATABASE_HOST=...
DATABASE_PORT=5432
DATABASE_NAME=...
DATABASE_USERNAME=...
DATABASE_PASSWORD=...
DATABASE_SSL=true_or_false
CLIENT_URL=https://avenir-team.ru
PREVIEW_SECRET=...
```

## Backup policy

Обязательно:

- ежедневный backup PostgreSQL;
- backup media storage;
- проверка restore минимум на staging;
- хранение backup вне VPS.

## Security checklist

- CMS admin password сильный.
- Strapi admin по возможности ограничен IP/VPN.
- HTTPS включён.
- CORS разрешает только frontend domain.
- API token read-only.
- Secrets не выводятся в logs.
- `/admin` не индексируется.

## Критерии приёмки

- Strapi production доступен по HTTPS.
- Next.js production получает данные из Strapi production.
- Media отображаются на публичном сайте.
- Перезапуск CMS не удаляет данные и uploads.
- Backup настроен и протестирован.
- Revalidation webhook из Strapi доходит до Next.js.

## Риски

- Без backup БД публикации и контент могут быть потеряны.
- Без внешнего media storage uploads могут исчезнуть при redeploy.
- Без CORS/security ограничений CMS API становится лишней surface area.


---

## Definition of Done

- Код/конфигурация задачи попали в репозиторий.
- Все новые переменные окружения описаны в `.env.example` и документации.
- Обновлены зависимости или задачи, которые зависят от результата этой задачи.
- Проверены happy-path и минимум один edge-case.
- Нет секретов, токенов, паролей и приватных URL в git.
