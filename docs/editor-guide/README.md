# Editor Guide

This guide defines the editorial rules for Strapi content used by the public
Next.js site.

For the end-to-end publication process, use the
[content workflow](./content-workflow.md). It covers roles, Article and Case
creation, preview, publish verification, SEO, media, related content, slug
rules, and edge cases.

## Tags

- Create tags once in `Content Manager -> Collection types -> Tag`.
- Use lowercase ASCII slugs, for example `crm`, `automation`, `bi`, `finance`.
- Set `scope` to `blog` for blog-only tags, `case` for case-only tags, and
  `shared` when the same tag is intentionally used in both sections.
- Do not create duplicate tags with different capitalization or spelling, for
  example `CRM`, `crm`, and `ЦРМ`.
- Every published Article must have at least one tag.
- Every published Case must have at least one tag.

## Blog Articles

- Fill `title`, `slug`, `author`, one body field (`contentMarkdown` preferred
  or `content` Blocks fallback), and at least one `tags` relation before
  publishing.
- Paste Markdown directly into `contentMarkdown` for routine editorial work.
  If both `contentMarkdown` and `content` are filled, `contentMarkdown` wins on
  the public site.
- Use the Article preview URL template
  `{CLIENT_URL}/api/preview?secret={PREVIEW_SECRET}&collection=articles&slug={slug}`
  to inspect drafts before publishing.
- `relatedArticles` is a manual relation. Add 2-3 related articles when there
  is a useful editorial connection; it is optional for MVP.
- Related articles should point only to materials that are ready to publish on
  the public site. The frontend requests published content and hides the block
  when the relation is empty.
- Do not change `slug` after publication unless a redirect task has been
  created and shipped.

## Cases

- Fill `title`, `slug`, `description`, one body field (`contentMarkdown`
  preferred or `content` Blocks fallback), and at least one `tags` relation
  before publishing.
- Legacy projects migrated from the old CRA site keep `legacyProjectId` filled
  so `/projects/:id` redirects continue to resolve to the matching case slug.
- Use the Case preview URL template
  `{CLIENT_URL}/api/preview?secret={PREVIEW_SECRET}&collection=cases&slug={slug}`
  to inspect drafts before publishing.
- Case filtering on `/cases` is driven by related Tag records. The UI-only
  `Все` option is not stored in Strapi.
- Keep `legacyProjectId` only for cases that need a redirect from an old
  `/projects/:id` URL.
- Do not change `slug` after publication unless a redirect task has been
  created and shipped.
- If a migrated case has no cover image, upload an approved image to Media
  Library and attach it manually. Do not use the old imported React image module
  name as a CMS value.

## Content Manager List Views

Strapi stores Content Manager list view preferences through the admin UI for
each content type. Configure them after the CMS is running:

1. Open `Content Manager -> Collection types -> Article`.
2. Click the list view settings button, then `Configure the view`.
3. In `View`, keep these columns in order: `title`, `slug`, `author`,
   `publishedAt`, `tags`.
4. Save the view.
5. Open `Content Manager -> Collection types -> Case`.
6. Click the list view settings button, then `Configure the view`.
7. In `View`, keep these columns in order: `title`, `slug`, `date`, `tags`,
   `legacyProjectId`.
8. Save the view.
