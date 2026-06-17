# Deployment

Production deployment is documented in the [production runbook](./production-runbook.md). It covers the Avenir production domains, Docker Compose setup for Strapi/PostgreSQL, reverse proxy/TLS, backup and restore, webhook revalidation, security checks, smoke tests, and rollback.

The CI/CD branch strategy, GitHub Actions environments, release checklist, and rollback workflow are documented in the [release process](./release-process.md).

Production cutover, operator sign-off gates, live smoke checks, the first 24-72 hour monitoring window, and launch rollback criteria are documented in the [launch cutover and monitoring runbook](./launch-cutover-monitoring.md).

See [Strapi to Next.js integration](./strapi-next-integration.md) for the read-only token, public permissions, preview URLs, webhook, and secret-handling runbook.

Editors should use the [content workflow](../editor-guide/content-workflow.md)
after preview and revalidation are configured. It describes draft preview,
publication checks, and what to do when published content does not refresh.

## Environment Variables

The root `.env.example` lists the required variables for local development and deployment preparation.

Production CMS values can be copied from `apps/cms/.env.production.example` into an uncommitted `apps/cms/.env.production` file. Production web values should be stored in the hosting platform secret store or an uncommitted runtime env file.

| Variable | Area | Purpose |
| --- | --- | --- |
| `NODE_ENV` | Shared | Runtime environment mode. |
| `PUBLIC_SITE_URL` | Shared | Public canonical site URL used by shared tooling. |
| `AVENIR_CMS_IMAGE` | Deploy | Optional Docker Compose image override used by CI/CD deploy and rollback commands. |
| `NEXT_PUBLIC_SITE_URL` | Web | Browser-visible public site URL for Next.js. |
| `STRAPI_URL` | Web | Server-side URL for the Strapi API. |
| `STRAPI_API_TOKEN` | Web | Read-only API token for published CMS content. |
| `AVENIR_ENABLE_CASES_FALLBACK` | Web | Local smoke-only flag for deterministic `/cases` fixture data when Strapi is unavailable; keep `false` in production. |
| `AVENIR_ENABLE_BLOG_FALLBACK` | Web | Local smoke-only flag for deterministic `/blog` fixture data when Strapi is unavailable; keep `false` in production. |
| `REVALIDATION_SECRET` | Web/CMS | Shared secret checked by the Next.js revalidation endpoint and sent by the Strapi webhook header. |
| `PREVIEW_SECRET` | Web/CMS | Shared secret for preview or draft-mode entry points and Strapi preview URL setup. |
| `HOST` | CMS | Strapi bind host. |
| `PORT` | CMS | Strapi HTTP port. |
| `APP_KEYS` | CMS | Strapi application keys. |
| `ENCRYPTION_KEY` | CMS | Strapi encryption key for protected internal data. |
| `API_TOKEN_SALT` | CMS | Salt for Strapi API tokens. |
| `ADMIN_JWT_SECRET` | CMS | Secret for Strapi admin JWTs. |
| `TRANSFER_TOKEN_SALT` | CMS | Salt for Strapi transfer tokens. |
| `JWT_SECRET` | CMS | Strapi JWT secret. |
| `DATABASE_CLIENT` | CMS | Database driver name. |
| `DATABASE_HOST` | CMS | Database host. |
| `DATABASE_PORT` | CMS | Database port. |
| `DATABASE_NAME` | CMS | Database name. |
| `DATABASE_SCHEMA` | CMS | PostgreSQL schema used by Strapi. |
| `DATABASE_USERNAME` | CMS | Database user. |
| `DATABASE_PASSWORD` | CMS | Database password. |
| `DATABASE_SSL` | CMS | Database TLS toggle. |
| `DATABASE_POOL_MIN` | CMS | Minimum PostgreSQL connection pool size. |
| `DATABASE_POOL_MAX` | CMS | Maximum PostgreSQL connection pool size. |
| `CLIENT_URL` | CMS | Public web app URL allowed by CMS integrations and Strapi CORS. Use `http://localhost:3000` locally and `https://avenir-team.ru` in production. |
| `S3_ENDPOINT` | CMS/Web | S3-compatible storage endpoint for production media. |
| `S3_REGION` | CMS | S3-compatible storage region. |
| `S3_BUCKET` | CMS | Bucket used by Strapi Upload in staging/production. |
| `S3_ACCESS_KEY_ID` | CMS | Access key for the media bucket; keep server-side only. |
| `S3_SECRET_ACCESS_KEY` | CMS | Secret key for the media bucket; keep server-side only. |
| `S3_PUBLIC_URL` | CMS/Web | Public CDN or bucket URL used by Strapi media URLs and Next image allow-list. |

`STRAPI_API_TOKEN`, `REVALIDATION_SECRET`, and `PREVIEW_SECRET` are server-only secrets. They must never use a `NEXT_PUBLIC_` prefix and must not be read from Client Components.

## Media Storage

Local development uses Strapi's local Upload provider and writes files to `apps/cms/public/uploads`. That directory is ignored except for an optional `.gitkeep`; uploaded local media should never be committed.

Staging and production must use S3-compatible object storage through `@strapi/provider-upload-aws-s3`. The chosen strategy works for AWS S3 and compatible providers such as Yandex Object Storage, Selectel S3, and Timeweb Cloud S3. Set all `S3_*` variables in the CMS runtime. `S3_PUBLIC_URL` should point at the public CDN or bucket host that browsers can load.

Do not rely on ephemeral container storage for production media. If S3 is temporarily unavailable and local uploads are used during an incident, the container must mount `apps/cms/public/uploads` to a persistent volume with backups before accepting editor uploads.

Next.js image optimization allows local Strapi uploads by default and also reads `STRAPI_URL` and `S3_PUBLIC_URL` at build/start time to allow the production CMS/CDN hosts. If these values change, rebuild or restart the web app so `images.remotePatterns` is regenerated. Do not hardcode private CMS, CDN, or bucket domains in the repository.

Recommended source image sizes:

| Use | Size |
| --- | --- |
| Case card cover | `640x420` |
| Case detail cover | `1440x720` |
| Blog card cover | `640x420` |
| Blog detail cover | `1440x720` |
| Open Graph image | `1200x630` |

## Legacy Project Cutover

Before enabling the Next.js `/cases` section as the canonical portfolio, migrate the old CRA projects into Strapi:

```bash
pnpm check:legacy-projects
pnpm migrate:projects:dry
pnpm build:cms
pnpm migrate:projects
```

Run the write migration only with the target CMS environment loaded. The script reads `scripts/legacy-projects.json`, creates or updates `Case` entries by `legacyProjectId` or `slug`, skips `#` placeholder links, and publishes by default. Use `--draft` if content editors need a review pass before publishing.

Images require a manual Media Library step. Upload legacy assets to the configured upload provider or S3-backed media library, then pass an uncommitted `--media-map=scripts/project-media-map.local.json` file if media IDs should be attached during migration. Do not commit media maps with real CMS file IDs, API tokens, `.env` files, database exports, or uploaded binaries.

Next.js serves permanent redirects for `/projects`, every known `/projects/:id`, and a numeric fallback to `/cases`. Rebuild/redeploy the web app after changing `apps/web/src/lib/legacyProjectRedirects.ts` or `apps/web/next.config.ts`.
