# Production Deployment Runbook

This runbook covers the task 23 production path for the Avenir Next.js site and Strapi CMS.

Production cutover steps and the first monitoring window are tracked in [launch cutover and monitoring](./launch-cutover-monitoring.md). Use this runbook for infrastructure commands and rollback mechanics, then record launch sign-off there.

## Target Topology

| Component | Production target | Public URL |
| --- | --- | --- |
| Next.js web | Vercel or a Node host running the root `Dockerfile` | `https://avenir-team.ru` |
| Strapi CMS | VPS with Docker Compose | `https://cms.avenir-team.ru` |
| PostgreSQL | Managed PostgreSQL or the `postgres` service with a persistent volume | private |
| Media | S3-compatible object storage through Strapi Upload provider | public CDN/bucket URL |
| Reverse proxy | Nginx or Caddy with Let's Encrypt TLS | `https://cms.avenir-team.ru` |

The checked-in `compose.production.yml` hosts Strapi and PostgreSQL on a VPS. It binds Strapi to `127.0.0.1:1337`, so public traffic must pass through the reverse proxy and TLS terminates before reaching Strapi.

## Production Environment

Create uncommitted runtime files from the examples:

```bash
cp apps/cms/.env.production.example apps/cms/.env.production
cp .env.example .env.production.web
```

Required web values:

```bash
NEXT_PUBLIC_SITE_URL=https://avenir-team.ru
STRAPI_URL=https://cms.avenir-team.ru
STRAPI_API_TOKEN=<read-only published-content token>
REVALIDATION_SECRET=<same value used by Strapi webhook>
PREVIEW_SECRET=<same value used by Strapi preview URLs>
S3_PUBLIC_URL=<public media CDN or bucket URL>
AVENIR_ENABLE_CASES_FALLBACK=false
AVENIR_ENABLE_BLOG_FALLBACK=false
```

Required CMS values are listed in `apps/cms/.env.production.example`. Generate unique production values for all Strapi secrets with:

```bash
openssl rand -base64 32
```

Do not commit `.env.production`, database dumps, media exports, API tokens, webhook secrets, or S3 credentials.

## CMS Deploy

Validate the production compose model before deploying:

```bash
docker compose --env-file apps/cms/.env.production.example -f compose.production.yml config
```

Build and start Strapi on the VPS:

```bash
docker compose --env-file apps/cms/.env.production -f compose.production.yml build cms
docker compose --env-file apps/cms/.env.production -f compose.production.yml up -d
docker compose --env-file apps/cms/.env.production -f compose.production.yml ps
curl -fsS http://127.0.0.1:1337/_health
```

CI/CD deploys the CMS by setting `AVENIR_CMS_IMAGE` to an immutable GHCR image tag such as `ghcr.io/<owner>/<repo>-cms:sha-<git-sha>` and then running Compose with `--no-build`. Manual rollback can use the same override.

Install the reverse proxy config from `deploy/nginx/cms.avenir-team.ru.conf`, issue a Let's Encrypt certificate for `cms.avenir-team.ru`, and reload Nginx:

```bash
nginx -t
systemctl reload nginx
curl -fsS https://cms.avenir-team.ru/_health
```

If admin access can be restricted, apply IP allow-listing or VPN rules at the VPS firewall or reverse proxy layer.

## Web Deploy

Preferred path: deploy `apps/web` to Vercel with `pnpm build:web` and the production web environment above.

Container path: the root `Dockerfile` builds the Next.js standalone server for `apps/web`:

```bash
docker build -t avenir-web:<git-sha> .
docker run --rm -p 3000:3000 \
  -e NEXT_PUBLIC_SITE_URL=https://avenir-team.ru \
  -e STRAPI_URL=https://cms.avenir-team.ru \
  -e STRAPI_API_TOKEN=<read-only token> \
  -e REVALIDATION_SECRET=<secret> \
  -e PREVIEW_SECRET=<secret> \
  -e S3_PUBLIC_URL=<public media URL> \
  avenir-web:<git-sha>
```

Use immutable image tags such as a git SHA. Do not deploy `latest` to production.

## Strapi To Next Revalidation

Configure a Strapi webhook for publish/unpublish changes:

- URL: `https://avenir-team.ru/api/revalidate`
- Method: `POST`
- Header: `x-revalidation-secret: <REVALIDATION_SECRET>`
- Body: include the Strapi model and slug so the Next endpoint can revalidate the affected route.

Verify after deployment:

```bash
curl -fsS -X POST https://avenir-team.ru/api/revalidate \
  -H "content-type: application/json" \
  -H "x-revalidation-secret: $REVALIDATION_SECRET" \
  -d '{"model":"article","slug":"deployment-smoke"}'
```

An invalid secret must return `401`; a valid secret must return a successful JSON response.

## Backup And Restore

PostgreSQL backups must run daily and be copied outside the VPS:

```bash
BACKUP_DIR=/var/backups/avenir/postgres bash deploy/scripts/backup-postgres.sh
rclone copy /var/backups/avenir remote:avenir/postgres
```

Keep at least 14 daily backups and 3 monthly backups. Store backup checksums with the dump files.

Media backups:

- S3 production media: enable bucket versioning or provider snapshots and replicate/copy to a second bucket or backup account.
- Local incident fallback media: back up the `cms_uploads` volume before accepting editor uploads and move files to S3 after the incident.

Restore test on staging at least monthly:

```bash
docker compose --env-file apps/cms/.env.production -f compose.production.yml up -d postgres
bash deploy/scripts/restore-postgres.sh backups/postgres/<database>-<timestamp>.dump
curl -fsS http://127.0.0.1:1337/_health
```

After restore, verify that the Strapi admin opens, published article/case entries exist, media URLs load, and the Next staging site can fetch CMS content.

## Security Checklist

- Strapi admin users use strong passwords and MFA if available.
- `https://cms.avenir-team.ru` is HTTPS-only.
- `/admin` and CMS API responses include `X-Robots-Tag: noindex, nofollow` through the reverse proxy.
- CORS permits only the configured `CLIENT_URL`; production must set it to `https://avenir-team.ru`.
- Public website uses a read-only Strapi API token.
- Secrets are stored in the deployment platform or uncommitted `.env.production`, never in git or logs.
- Database and S3 credentials are rotated after staff changes or suspected exposure.
- The `cms_uploads` Docker volume exists only for persistence/fallback; production media should use S3-compatible storage.

## Rollback

For CMS image rollback, redeploy the previous immutable image tag:

```bash
AVENIR_CMS_IMAGE=ghcr.io/<owner>/<repo>-cms:sha-<previous-git-sha> \
  docker compose --env-file apps/cms/.env.production -f compose.production.yml up -d --no-build cms
curl -fsS https://cms.avenir-team.ru/_health
```

For web rollback, use the hosting provider's previous deployment or run the previous `avenir-web:<git-sha>` image. After rollback, verify:

```bash
curl -fsS https://avenir-team.ru
curl -fsS https://avenir-team.ru/api/revalidate \
  -H "x-revalidation-secret: invalid" -X POST
```

Do not roll back the database automatically. Restore database backups only after confirming data corruption or failed migrations and only after taking a fresh pre-restore backup.

## Production Smoke Checklist

1. `https://cms.avenir-team.ru/_health` returns success over HTTPS.
2. Restarting `cms` leaves PostgreSQL data and `cms_uploads` volume intact.
3. `https://avenir-team.ru/blog` and `https://avenir-team.ru/cases` render content from production Strapi.
4. Public media URLs load through the configured `S3_PUBLIC_URL`.
5. Invalid revalidation secret returns `401`; valid webhook request revalidates the expected path.
6. Latest PostgreSQL backup exists outside the VPS and a staging restore test is recorded.

For launch day, run the reusable smoke gate from the repository root:

```bash
AVENIR_LAUNCH_SITE_URL=https://avenir-team.ru \
AVENIR_LAUNCH_CMS_URL=https://cms.avenir-team.ru \
AVENIR_LAUNCH_BLOG_SLUG=<published-article-slug> \
AVENIR_LAUNCH_CASE_SLUG=<published-case-slug> \
pnpm check:launch-smoke
```
