# QA Checklist

This checklist gates the Next.js + Strapi migration before production launch. Automated commands must pass first, then staging owners complete the manual sign-off sections.

## Automated Gate

Run from the repository root:

```bash
pnpm lint
pnpm test
pnpm build:web
pnpm build:cms
```

Optional live smoke gate against a deployed or locally started web app:

```bash
AVENIR_SMOKE_BASE_URL=https://staging.example.com pnpm test:web
```

Launch cutover smoke gate:

```bash
pnpm check:launch-smoke
AVENIR_LAUNCH_SITE_URL=https://avenir-team.ru \
AVENIR_LAUNCH_CMS_URL=https://cms.avenir-team.ru \
AVENIR_LAUNCH_BLOG_SLUG=<published-article-slug> \
AVENIR_LAUNCH_CASE_SLUG=<published-case-slug> \
pnpm check:launch-smoke
```

`pnpm test` covers case filtering, slug/rich-text anchors, Strapi normalization, `getStrapiMediaUrl`, Strapi list/detail/not-found behavior, SEO source assertions, route smoke assertions, and CMS package test placeholders.

## SEO QA

- [ ] Every public route has a unique title and description.
- [ ] Canonical URLs resolve for `/`, `/cases`, `/cases/[slug]`, `/blog`, `/blog/[slug]`, service, team, and legal pages.
- [ ] Open Graph metadata includes title, description, URL, and image fallback for case and article detail pages.
- [ ] Exactly one visible H1 is present on each checked page.
- [ ] `/sitemap.xml` includes static pages plus published case and article URLs.
- [ ] `/robots.txt` links to `/sitemap.xml` and does not block `/_next/`.
- [ ] Article pages emit Article JSON-LD and breadcrumb JSON-LD.
- [ ] Case pages emit CreativeWork JSON-LD and breadcrumb JSON-LD.

## Responsive QA

Check widths: 1440, 1024, 768, and 390.

- [ ] Header navigation remains usable without overlap.
- [ ] Cases grid renders as 3 columns on desktop, 2 where tablet space allows, and 1 on mobile.
- [ ] Case tags wrap or scroll without clipping labels.
- [ ] Case search input and empty state remain visible at 390px.
- [ ] Blog article table of contents collapses or moves below content without covering text.
- [ ] Breadcrumbs wrap cleanly on case, blog, service, and team detail pages.
- [ ] Cover images keep their intended aspect ratio and do not stretch.
- [ ] Rich text tables, quotes, CTA blocks, and images stay inside the viewport.

## CMS Editorial QA

Use a staging Strapi instance with webhook secrets and preview secrets configured.

- [ ] Create a draft article with cover image, author, tags, SEO fields, and rich text blocks.
- [ ] Preview the draft article through `/api/preview` before publishing.
- [ ] Publish the article and confirm it appears on `/blog`, `/blog/[slug]`, and `/sitemap.xml`.
- [ ] Unpublish the article and confirm it disappears from `/blog` and returns 404 by slug.
- [ ] Create a draft case with cover image, gallery, tags, links, SEO fields, and rich text blocks.
- [ ] Preview the draft case through `/api/preview` before publishing.
- [ ] Publish the case and confirm it appears on `/cases`, `/cases/[slug]`, filters, and `/sitemap.xml`.
- [ ] Unpublish the case and confirm it disappears from `/cases` and returns 404 by slug.
- [ ] Update article and case tags, then confirm list filters and related content remain correct.
- [ ] Trigger revalidation from Strapi publish and unpublish events and confirm stale content is refreshed.

## E2E Smoke QA

- [ ] `/` opens and renders the landing content.
- [ ] `/cases` opens.
- [ ] Cases search filters visible results.
- [ ] Cases tag filter changes visible results and empty state is readable.
- [ ] A published `/cases/[slug]` opens.
- [ ] Unknown case slug returns 404.
- [ ] `/blog` opens.
- [ ] A published `/blog/[slug]` opens.
- [ ] Unknown blog slug returns 404.
- [ ] `/projects` redirects permanently to `/cases`.
- [ ] Legacy `/projects/[id]` redirects to the mapped `/cases/[slug]`.

## Staging Sign-Off

- [ ] Automated gate passed on the release branch.
- [ ] Live smoke gate passed against staging or the staging exception is documented.
- [ ] SEO QA completed.
- [ ] Responsive QA completed for all required breakpoints.
- [ ] CMS editorial QA completed.
- [ ] Preview and revalidation verified manually.
- [ ] No test content, secrets, private URLs, or draft-only links are visible in production-bound output.
- [ ] Release owner approved production launch.

## Launch Cutover QA

- [ ] Pre-launch content checklist in `docs/deployment/launch-cutover-monitoring.md` is signed off.
- [ ] Production technical checklist is signed off, including Strapi health, preview secret rejection, revalidation, backup, and CI green.
- [ ] Production SEO checklist is signed off, including sitemap, robots, `/blog`, `/cases`, published content URLs, and legacy `/projects` redirects.
- [ ] `pnpm check:launch-smoke` passed locally without live URLs.
- [ ] Live `pnpm check:launch-smoke` passed against production URLs, or each unavailable live check has an explicit operator exception.
- [ ] First 24-72 hour monitoring owner and start time are recorded.
- [ ] Critical error thresholds for 500s, legacy 404s, webhook failures, image errors, sitemap/robots, Core Web Vitals, and logs are acknowledged.
- [ ] Frontend, CMS, and DNS rollback paths are confirmed before cutover.
