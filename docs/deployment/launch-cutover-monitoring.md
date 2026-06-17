# Launch Cutover And Monitoring

This runbook covers task 26 launch readiness for replacing the legacy site with the Next.js and Strapi platform.

Production availability cannot be proven from a local repository checkout. The launch owner must complete the operator sign-off gates below in staging and production before declaring cutover complete.

## Required Operators

| Area | Owner | Sign-off evidence |
| --- | --- | --- |
| Release | Release owner | Green CI/CD run, deployed commit SHA, rollback owner named. |
| Content | Editor or content owner | Published sample article, at least three published cases or migrated legacy projects, no draft-only URLs. |
| CMS | CMS operator | Strapi health, admin login, read-only API token, webhook, preview secret, backup. |
| SEO | SEO owner | Sitemap, robots, canonical host, redirects, Search Console or equivalent checks. |
| Monitoring | On-call owner | First 24-72 hour watch started, alert channels known, error threshold agreed. |

## Pre-launch sign-off

### Content

- [ ] At least one article is published in production Strapi.
- [ ] At least three cases are published, or the legacy projects migration has been completed and verified.
- [ ] Every published Article and Case has a non-empty `slug`.
- [ ] SEO fields are filled or fallback metadata is visibly acceptable.
- [ ] Cover images, gallery images, author avatars, and Open Graph images load from the configured media host.
- [ ] Test or placeholder content is unpublished before production launch.

### Technical

- [ ] Production environment variables match `.env.example` and `apps/cms/.env.production.example`.
- [ ] `CLIENT_URL=https://avenir-team.ru` is set for Strapi production CORS.
- [ ] `AVENIR_ENABLE_CASES_FALLBACK=false` and `AVENIR_ENABLE_BLOG_FALLBACK=false` in production.
- [ ] Strapi is reachable at `https://cms.avenir-team.ru/_health`.
- [ ] Next.js production fetches published Strapi content at `https://avenir-team.ru`.
- [ ] Invalid preview requests return `401`.
- [ ] Invalid revalidation requests return `401`.
- [ ] A valid Strapi publish webhook reaches `https://avenir-team.ru/api/revalidate`.
- [ ] Latest PostgreSQL backup exists outside the VPS.
- [ ] Media storage backup/versioning is enabled.
- [ ] CI is green for the release commit.

### SEO

- [ ] `https://avenir-team.ru/sitemap.xml` returns `200`.
- [ ] `https://avenir-team.ru/robots.txt` returns `200` and references the sitemap.
- [ ] `/blog` and `/cases` are present in the sitemap.
- [ ] Published article and case URLs are present in the sitemap.
- [ ] `/projects` redirects permanently to `/cases`.
- [ ] Sample legacy `/projects/:id` URLs redirect permanently to their mapped `/cases/:slug` URL or to `/cases` for numeric fallback.
- [ ] Canonical URLs point to `https://avenir-team.ru`.
- [ ] `cms.avenir-team.ru` responses and `/admin` are not indexable.

## Local And Live Smoke

Run the local self-check before asking for launch approval:

```bash
pnpm check:launch-smoke
git diff --check
```

Run live smoke only from an operator shell that has the production URLs and optional secrets. Do not commit these values:

```bash
AVENIR_LAUNCH_SITE_URL=https://avenir-team.ru \
AVENIR_LAUNCH_CMS_URL=https://cms.avenir-team.ru \
AVENIR_LAUNCH_BLOG_SLUG=<published-article-slug> \
AVENIR_LAUNCH_CASE_SLUG=<published-case-slug> \
AVENIR_LAUNCH_LEGACY_PROJECT_ID=<legacy-project-id> \
pnpm check:launch-smoke
```

To verify the valid revalidation path, add `AVENIR_LAUNCH_REVALIDATION_SECRET` only in the operator shell:

```bash
AVENIR_LAUNCH_SITE_URL=https://avenir-team.ru \
AVENIR_LAUNCH_REVALIDATION_SECRET=<production-secret> \
AVENIR_LAUNCH_BLOG_SLUG=<published-article-slug> \
pnpm check:launch-smoke
```

The script is intentionally safe without URLs: it validates that the repository contains the launch runbook and QA links. With URLs, it checks public routes, sitemap, robots, image responses, legacy redirects, Strapi health, invalid preview secret rejection, invalid revalidation secret rejection, and optional valid revalidation.

## Launch Steps

1. Freeze content edits except launch-critical corrections.
2. Record the current production commit, deployment id, CMS image tag, DNS/proxy state, and rollback owner.
3. Back up the current production site state if the legacy platform supports export or snapshot.
4. Back up Strapi production PostgreSQL and confirm the backup was copied outside the VPS.
5. Confirm media storage backup/versioning is active.
6. Deploy Strapi production through the release process.
7. Verify `https://cms.avenir-team.ru/_health` and inspect Strapi logs.
8. Verify Strapi admin login, read-only API token, CORS, preview secret, and webhook configuration.
9. Deploy Next.js production through the release process.
10. Run smoke routes:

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

11. Verify redirects:

```text
/projects
/projects/1
/projects/2
```

12. Publish or republish an approved smoke entry in Strapi and confirm Next.js revalidation updates the public page.
13. Check logs and error dashboards for Next.js, Strapi, reverse proxy, and webhook delivery.
14. Notify the team that the editor workflow is active.
15. Start the first monitoring window and record the start time.

## 24-72 Hour Monitoring Window

Check at launch time, after 1 hour, after 4 hours, after 24 hours, and daily until 72 hours.

| Signal | Critical threshold | Action |
| --- | --- | --- |
| Next.js 500 errors | Any repeated 500 on public pages, or any 500 on `/blog`, `/cases`, sitemap, or revalidation. | Triage logs, roll back frontend if release-specific. |
| Legacy URL 404s | Repeated 404 for `/projects` or known `/projects/:id` links. | Add or fix redirect, redeploy frontend, verify sitemap. |
| Strapi health/logs | `_health` fails, admin unavailable, or repeated database/media errors. | Use CMS rollback or restore path from production runbook. |
| Webhook failures | Publish/unpublish does not refresh public pages, or webhook returns non-2xx with valid secret. | Verify secret, payload, endpoint logs, and re-run revalidation. |
| Image loading errors | Broken cover, gallery, author, or OG images on production pages. | Check `S3_PUBLIC_URL`, bucket/CDN access, Next image allow-list, and media backup. |
| Sitemap/robots | Non-200 response, missing `/blog`, missing `/cases`, or blocked render assets. | Fix Next SEO config and redeploy frontend. |
| Core Web Vitals | LCP above 2.5s, INP above 200ms, or CLS above 0.1 in field or synthetic monitoring. | Inspect largest media, scripts, fonts, cache, and layout shifts. |
| Logs and alerts | Error rate materially above the pre-launch baseline. | Open incident channel, assign owner, decide rollback or hotfix. |

The launch is stable only after the full monitoring window has no critical open errors, no unresolved redirect regressions, and no blocked editor publish workflow.

## Rollback

Use the rollback sections in [production runbook](./production-runbook.md) and [release process](./release-process.md) as the source of truth for commands.

### Frontend

- Prefer promoting the previous successful Vercel deployment for `https://avenir-team.ru`.
- If running the web container path, redeploy the previous immutable web image tag.
- Verify `/`, `/blog`, `/cases`, `/projects`, `/sitemap.xml`, and `/robots.txt` after rollback.
- Do not roll back Strapi only because the frontend release failed.

### CMS

- If the problem is only frontend rendering, keep CMS as-is.
- If the problem is a CMS image regression, redeploy the previous immutable image with `AVENIR_CMS_IMAGE` as documented in `production-runbook.md`.
- If the problem is data corruption or a destructive schema/content operation, take a fresh pre-restore backup, then restore the last known-good PostgreSQL backup and verify media.

### DNS And Proxy

- Preserve previous DNS/proxy settings until the 72 hour monitoring window closes.
- If DNS was changed and the new stack is unavailable, restore the previous DNS/proxy target and keep both old and new deployment identifiers in the incident notes.
- After DNS rollback, verify the canonical host, HTTPS certificate, `/projects` redirects, sitemap, and robots.

## Launch Record Template

```text
Date/time:
Release owner:
Monitoring owner:
Commit SHA:
Vercel deployment:
CMS image:
Backup id/path:
Sample article slug:
Sample case slug:
Legacy project ids checked:
Smoke command/result:
Known exceptions:
Rollback decision deadline:
Monitoring window end:
```
