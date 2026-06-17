# ADR 0001: Next.js + Strapi

Status: Accepted
Date: 2026-05-30

## Context

The current Avenir public site is a CRA React SPA with React Router, static project data in `src/data/projects.js`, client-side SEO helpers, and a static sitemap. This works for a marketing landing and portfolio, but it is not a suitable primary platform for an editor-managed blog and case library.

The next platform must support regular publishing without developer changes, stable content URLs, per-entry SEO metadata, media management, draft review, relationships between entries, and a sitemap that reflects published content.

## Decision

Avenir migrates from CRA React SPA to a two-app architecture:

- **Next.js App Router** is the public website layer for routes, layouts, server rendering, SEO metadata, sitemap generation, ISR, and on-demand revalidation.
- **Strapi 5** is the CMS for content models, media, Draft & Publish, editorial roles, and API access.
- **PostgreSQL** is the production database for Strapi.
- **S3-compatible storage** is the production media storage for Strapi uploads.

CRA is not the target platform for further development of blog and case functionality. Existing CRA code can remain as migration source material during the transition, but new blog/case capabilities should be implemented in the Next.js + Strapi platform.

## Reasons

- Blog and case publishing must be managed by editors instead of requiring developer changes to static JavaScript data.
- Public content pages need server-generated title, description, canonical, Open Graph metadata, structured data, and sitemap entries.
- The current `/projects` data model is static and does not scale to recurring content publishing, filtering, tagging, authoring, related content, or draft review.
- Strapi 5 provides content models, media library, Draft & Publish, roles, permissions, and REST API access for the content workflow.
- Next.js App Router provides route-level metadata, dynamic routing, sitemap and robots generation, server-side data fetching, ISR, and revalidation primitives for public content.

## URL Strategy

The target public content URLs are:

```text
/blog
/blog/[slug]
/cases
/cases/[slug]
```

The existing project URLs are legacy URLs and must redirect to the case section:

```text
/projects      -> /cases
/projects/[id] -> /cases/[slug]
```

During content migration, each legacy project id must be mapped to the corresponding case slug. If a legacy project cannot be mapped, the fallback should be a safe redirect to `/cases` rather than a broken page.

## API And Revalidation Strategy

Next.js reads published content from the Strapi REST API from the server side.

REST queries should request only the data needed by each route using `fields` and `populate`. The frontend server-side integration uses a read-only Strapi API token with the minimum permissions required to read published content.

Strapi publication events trigger a webhook to a Next.js revalidation endpoint. The endpoint validates the webhook secret, then revalidates affected paths and tags so published content, listing pages, and generated metadata become fresh without a full redeploy.

Draft preview is handled by Strapi preview links and Next.js draft mode in a later roadmap task. Public pages must continue to read only published content unless preview mode is explicitly enabled.

## Environment Strategy

The platform uses three environments:

```text
local       # development on developer machines
staging     # content verification and QA before public release
production  # public website and production CMS
```

Required environment variables will be introduced by the implementation tasks that create the Next.js app, Strapi app, database connection, media storage, API token usage, preview, and revalidation. This ADR does not add new runtime variables, so `.env.example` is intentionally unchanged for this task.

All future environment variables must be documented in `.env.example` and supporting deployment documentation when they are introduced. Secrets, tokens, passwords, private database URLs, and private storage URLs must not be committed.

## Deployment Model

The target deployment model is:

- Next.js public website deployed as the web app.
- Strapi 5 deployed as the CMS app.
- PostgreSQL provisioned as the Strapi production database.
- S3-compatible object storage used for production uploads and media delivery.
- Staging mirrors the production shape closely enough to verify content publishing, media handling, preview, revalidation, and redirects before release.

The CMS and public website are independently deployable, but their environment configuration and webhook contracts must be versioned and documented together.

## Migration Approach

Existing portfolio content currently exposed under `/projects` becomes case content in Strapi and is published under `/cases`.

The migration path is:

1. Define the Strapi `Case` model and related content models.
2. Migrate current `PROJECTS` data into Strapi cases with stable slugs.
3. Implement `/cases` and `/cases/[slug]` in Next.js.
4. Add redirects from `/projects` and `/projects/[id]` to the new case URLs.
5. Keep the legacy route behavior only as long as needed for a controlled cutover.

## Consequences

- The repository evolves from a single CRA app into a platform with separate public website and CMS concerns.
- Deployment and operations must cover app runtime, database, media storage, backups, API tokens, webhook secrets, and rollback steps.
- Content modeling becomes a product concern shared by developers, editors, and QA.
- SEO behavior moves from client-side route metadata and static sitemap files to Next.js metadata and generated sitemap routes.
- The team can reference this ADR when deciding whether future blog and case work belongs in CRA or in the Next.js + Strapi platform.
