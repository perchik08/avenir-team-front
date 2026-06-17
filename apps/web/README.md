# Avenir Web

Next.js App Router application for the public Avenir Team website.

The current CRA source remains in the repository root as migration input until the page and component migration tasks are complete.

## Scripts

- `pnpm --filter web dev` starts the local Next.js dev server.
- `pnpm --filter web build` creates a production build.
- `pnpm --filter web lint` runs ESLint with the Next.js config.

## Strapi Data Layer

- Server-side CMS access lives in `src/lib/strapi`; do not import it from Client Components.
- List helpers throw `StrapiRequestError` by default. Explicit `fallback` options are only for local or staging flows.
- Detail helpers return `null` for missing slugs so route pages can call `notFound()`.
- Production pages should let CMS failures fail rendering or build instead of silently hiding content.
- `/cases` supports `AVENIR_ENABLE_CASES_FALLBACK=true` for local browser smoke when Strapi is unavailable. Keep it disabled in production.
- `/blog` supports `AVENIR_ENABLE_BLOG_FALLBACK=true` for local browser smoke when Strapi is unavailable. Keep it disabled in production.

## SEO Routes

- Next.js owns `sitemap.xml` through `src/app/sitemap.ts`; the legacy CRA `public/sitemap.xml` is not served by this app.
- Next.js owns `robots.txt` through `src/app/robots.ts`; it allows render assets and only blocks `/api/` and `/admin/`.

## Legacy Project Redirects

- Legacy CRA project URLs now redirect permanently from `/projects` to `/cases`.
- Numeric project URLs redirect through `src/lib/legacyProjectRedirects.ts`, for example `/projects/1` to `/cases/winbi`.
- Unmapped numeric project URLs fall back to `/cases` to avoid dead legacy URLs.
- Keep redirect slugs synchronized with `scripts/legacy-projects.json` and run `pnpm check:legacy-projects` after edits.
