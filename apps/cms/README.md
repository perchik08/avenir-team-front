# Avenir CMS

Strapi 5 TypeScript application for Avenir content management.

## Prerequisites

- Node.js 20 LTS or another Strapi-supported LTS version.
- pnpm 10.18.0 from the workspace root.
- Docker with Compose for local PostgreSQL.

## Environment

Copy `apps/cms/.env.example` to `apps/cms/.env` for local development and replace every `to_be_generated` value with generated secrets:

```bash
openssl rand -base64 32
```

Required CMS variables:

- `HOST`, `PORT`
- `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET`, `ENCRYPTION_KEY`
- `DATABASE_CLIENT=postgres`
- `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_NAME`, `DATABASE_USERNAME`, `DATABASE_PASSWORD`, `DATABASE_SSL`, `DATABASE_SCHEMA`
- `CLIENT_URL`, `PREVIEW_SECRET`, `REVALIDATION_SECRET`
- In staging/production: `S3_ENDPOINT`, `S3_REGION`, `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_PUBLIC_URL`

No real admin credentials, API tokens, or generated secrets should be committed.

## Next.js Integration Security

Use [the deployment integration runbook](../../docs/deployment/strapi-next-integration.md) for the Strapi to Next.js token, public permission, webhook, and preview contract.

Create a Strapi Content API token named `nextjs-web-readonly` in `Settings -> Global settings -> API Tokens`. Prefer a read-only token scoped to Article, Case, Author, Tag, and Upload files read access. Store the generated value only in the Next.js server runtime as `STRAPI_API_TOKEN`; do not add it to client code or any committed file.

Keep the unauthenticated Public role closed by default. If a public API is deliberately enabled later, allow only `find` and `findOne` for Article, Case, Author, and Tag plus Upload read access.

Create the `nextjs-revalidate` webhook in the Strapi admin UI after task 20 implements the Next.js endpoint:

```text
URL: ${CLIENT_URL}/api/revalidate
Header: x-revalidation-secret: <REVALIDATION_SECRET>
Events: entry.create, entry.update, entry.delete, entry.publish, entry.unpublish
```

Configure preview URL templates in the Strapi admin UI for editor preview:

```text
Article: {CLIENT_URL}/api/preview?secret={PREVIEW_SECRET}&collection=articles&slug={slug}
Case: {CLIENT_URL}/api/preview?secret={PREVIEW_SECRET}&collection=cases&slug={slug}
```

The Next.js preview endpoint validates `PREVIEW_SECRET`, verifies the Article or Case exists through the server-side Strapi token including draft content, enables Draft Mode, and redirects editors to `/blog/{slug}` or `/cases/{slug}`. Invalid secrets, invalid params, or missing records must not enable Draft Mode.

Do not commit webhook database exports, generated webhook secrets, API tokens, preview secrets, or admin credentials.

## Media Storage

Local development uses Strapi's local Upload provider and stores editor uploads under `apps/cms/public/uploads`. The uploads directory is ignored by git; keep only a placeholder file if the empty directory is needed.

Staging and production use S3-compatible object storage through `@strapi/provider-upload-aws-s3`. This provider can target AWS S3 and compatible services such as Yandex Object Storage, Selectel S3, and Timeweb Cloud S3. Configure all `S3_*` variables in the CMS runtime and expose public media through `S3_PUBLIC_URL`.

Production media must not live only in an ephemeral Docker container. Use S3-compatible storage as the normal path. If local uploads are ever used outside development, mount `apps/cms/public/uploads` to a persistent volume and back it up before accepting uploads.

Recommended source image sizes for editors:

| Use | Size |
| --- | --- |
| Case card cover | `640x420` |
| Case detail cover | `1440x720` |
| Blog card cover | `640x420` |
| Blog detail cover | `1440x720` |
| Open Graph image | `1200x630` |

## Local Development

Start PostgreSQL from the repository root:

```bash
docker compose up -d postgres
```

Install dependencies and start Strapi:

```bash
pnpm install
pnpm dev:cms
```

The admin UI is available at `http://localhost:1337/admin`.

## Create Admin User

Open `http://localhost:1337/admin` after the first local start and complete the Strapi admin registration form in the browser. Use local-only credentials and keep them out of git.

## Shared Content Models

The CMS contains shared collection types for blog and case content:

- `Author`: `name` is required, `slug` is generated from `name` and must be unique, `avatar` accepts a single image, `email` is private and not returned by the Content API, and `isActive` defaults to `true`.
- `Tag`: `title` is required and unique, `slug` is generated from `title` and must be unique, and `scope` is one of `blog`, `case`, or `shared` with `shared` as the default.
- `Article`: blog entry with required `title`, unique `slug`, required `author`, optional `excerpt`, optional single-image `coverImage`, optional `publishedAtDisplay`, required Rich Text Blocks `content`, repeatable `additionalLinks`, manual `relatedArticles`, `tags`, optional `category`, optional `seo`, and `isFeatured` defaulting to `false`.
- `Case`: case study with required `title`, unique `slug`, required 1-3 sentence `description` with a 600 character limit, optional single-image `coverImage`, `tags`, required Rich Text Blocks `content`, optional `clientName`, `industry`, `projectType`, `date`, repeatable `links`, optional image `gallery`, optional `seo`, `isFeatured` defaulting to `false`, and optional integer `legacyProjectId` for redirects from old `/projects/:id` URLs.

Reusable components live under the `shared` category:

- `shared.seo`: page metadata, canonical URL, OG image, and `noindex`.
- `shared.link`: label, URL, and external-link flag.
- `shared.cta`: title, description, and optional button fields.

Draft & Publish is disabled for `Author` and `Tag` so uniqueness validation happens on save. Draft & Publish is enabled for `Article` and `Case`: normal public REST requests return only published entries, and draft records require `status=draft`. In REST responses, draft records have `publishedAt: null`.

In Content Manager, use `name` as the intended Author display field, `title` as the intended Tag display field, and `title` as the intended Article and Case display field.

Slug fields use Strapi's UID field and an additional lifecycle validation. Slugs can contain only ASCII letters, numbers, hyphens, underscores, dots, and tildes; spaces and Cyrillic characters fail validation. For Cyrillic titles, enter an ASCII slug manually, for example `automation`.

Article and Case slugs are stricter because public canonical paths use `/blog/[slug]` and `/cases/[slug]`: they can contain only ASCII letters, numbers, and hyphens. Spaces, Cyrillic characters, underscores, dots, tildes, and special characters fail lifecycle validation.

Editorial taxonomy rules:

- Article entries need a minimum one tag before publication.
- Case entries need a minimum one tag before publication.
- Use `Tag.scope` to distinguish `blog`, `case`, and `shared` taxonomy. Reuse existing tags instead of creating duplicates with different capitalization or language.
- Article related articles are optional for MVP. When useful, choose 2-3 manually related published articles.
- Do not change an Article or Case slug after publication unless a redirect task exists for the old URL.

Content Manager list view preferences are stored by Strapi through the admin UI for each collection type. Configure them after the CMS is running:

- Article list view: `title`, `slug`, `author`, `publishedAt`, `tags`.
- Case list view: `title`, `slug`, `date`, `tags`, `legacyProjectId`.

To configure either list view, open `Content Manager -> Collection types -> Article` or `Case`, click the list view settings button, choose `Configure the view`, set the columns in the order above, and save.

## Blog API Fields

The `/blog` frontend list should request these Article fields and relations from `/api/articles`:

```text
title
slug
excerpt
coverImage
author.name
author.slug
publishedAt
tags.title
tags.slug
seo
```

The `/blog/[slug]` frontend page should request:

```text
title
slug
excerpt
coverImage
author
publishedAt
content
additionalLinks
relatedArticles
relatedArticles.coverImage
relatedArticles.tags
seo
tags
```

Public published query example:

```bash
curl "$STRAPI_URL/api/articles?populate=*"
```

Draft query example for authenticated preview/editor flows:

```bash
curl "$STRAPI_URL/api/articles?status=draft&populate=*"
```

Public roles/API tokens are configured in a later roadmap task; do not commit tokens or permission exports.

## Cases API Fields

The `/cases` frontend list should request these Case fields and relations from `/api/cases`:

```text
title
slug
description
coverImage
tags.title
tags.slug
clientName
industry
projectType
date
isFeatured
```

The `/cases/[slug]` frontend page should request:

```text
title
slug
description
coverImage
tags
content
clientName
industry
projectType
date
links
gallery
seo
legacyProjectId
```

Case tag filtering should use the related `Tag` records, for example by populating `tags` on published cases and deriving the available list from those records. The UI-only `Все` tag is not stored in CMS. Keep `legacyProjectId` populated only when a legacy `/projects/:id` redirect is needed.

Public published query example:

```bash
curl "$STRAPI_URL/api/cases?populate=*"
```

Draft query example for authenticated preview/editor flows:

```bash
curl "$STRAPI_URL/api/cases?status=draft&populate=*"
```

Public roles/API tokens are configured in a later roadmap task; do not commit tokens or permission exports.

## Local Test Records

Do not commit database data. To create deterministic local records for task testing, start PostgreSQL and run the seed after a CMS build:

```bash
docker compose up -d postgres
pnpm build:cms
pnpm --filter cms seed:shared
```

The seed creates `Author: Avenir Team` and tags `CRM`, `Автоматизация`, `BI`, `Финансы`, `Продажи`, and `Логистика` with ASCII slugs. It skips records that already exist by slug.

For blog testing, run the Article seed after the shared seed:

```bash
docker compose up -d postgres
pnpm build:cms
pnpm --filter cms seed:shared
pnpm --filter cms seed:blog
```

The blog seed creates one published article with slug `published-blog-article` and one draft article with slug `draft-blog-article`. It also ensures the `Avenir Team` author and the `crm`/`automation` tags exist. It skips records that already exist by slug and never commits database data.

For cases testing, run the Case seed after the shared seed:

```bash
docker compose up -d postgres
pnpm build:cms
pnpm --filter cms seed:shared
pnpm --filter cms seed:cases
```

The cases seed creates three published case studies with slugs `sales-automation-b2b`, `logistics-dashboard`, and `finance-analytics`. It ensures required tags exist, connects tags to cases for filtering checks, sets deterministic `legacyProjectId` values, skips records that already exist by slug, and never commits database data.

## Legacy Projects Migration

Task 21 prepares the old CRA `PROJECTS` array for Strapi `Case` migration. The serialized source lives in `scripts/legacy-projects.json`; it contains the 21 legacy records, checked ASCII slugs, text fields, tag slugs, real links, placeholder `#` links, and image hints. It does not serialize imported image modules.

Run a local validation first:

```bash
pnpm check:legacy-projects
pnpm migrate:projects:dry
```

Run the CMS migration only against an intended local, staging, or production Strapi database with valid CMS environment variables:

```bash
pnpm build:cms
pnpm migrate:projects
```

The migration is idempotent: it looks up existing cases by `legacyProjectId` or `slug`, creates missing case-scoped tags, updates existing cases, and creates missing cases. By default it publishes migrated cases so `/cases` can display them through the published Content API. Use `pnpm migrate:projects -- --draft` when editorial review should happen before publication.

The script intentionally skips links whose legacy `href` is exactly `#`. Cover images are not uploaded automatically. Upload known files such as `src/assets/projects/winbi.png` to the Strapi Media Library, then pass a local uncommitted media map if image IDs should be attached:

```bash
pnpm migrate:projects -- --media-map=scripts/project-media-map.local.json
```

Keep the media map, `.env`, database dumps, uploaded media, and real credentials out of git.

## Reset Local Database

To remove all local CMS data and recreate an empty PostgreSQL database:

```bash
docker compose down -v
docker compose up -d postgres
pnpm dev:cms
```

This deletes the local `postgres_data` Docker volume.

## Schema Changes and Migrations

Use the Strapi admin Content-Type Builder or Strapi generators for schema changes. Commit generated schema/config files under `src/api`, `src/components`, `config`, and `database/migrations` when they are part of a roadmap task.

For local schema verification:

```bash
pnpm --filter cms build
pnpm --filter cms lint
```

Do not commit `.env`, `.tmp`, `.cache`, `.strapi`, uploaded media, or SQLite database files.
