# Content Workflow

This workflow lets content authors, editors, and admins create, preview, and
publish Articles and Cases in Strapi without developer participation.

Use placeholders such as `{CLIENT_URL}` and `{PREVIEW_SECRET}` exactly as
documented in CMS settings. Do not paste real secrets into tickets, docs, or
screenshots.

## Roles

| Role | Responsibilities |
| --- | --- |
| Admin | Manages Strapi users, roles, permissions, webhooks, preview URL templates, and production settings. |
| Editor | Creates, reviews, previews, publishes, unpublishes, and updates Articles and Cases. |
| Author | Creates and edits drafts. Final publication goes through an Editor when moderation is required. |

Authors and Editors should not need code changes, migrations, or deployments
for routine content publication. Ask a developer only when a schema field,
redirect, integration, or production incident is involved.

## Slug Rules

Use stable, lowercase, ASCII slugs:

```text
Allowed: sales-automation-b2b
Not allowed: Автоматизация продаж
Not allowed: sales automation
Not allowed: sales_automation
```

Rules:

- Use Latin letters, digits, and hyphens only.
- Use lowercase.
- Do not use spaces, underscores, Cyrillic, punctuation, or dates unless the
  date is part of the editorial concept.
- Keep the slug stable after publication.
- If a published slug must change, create a redirect task before changing it in
  Strapi. Otherwise existing links, search results, and shares may break.

## Article Workflow

1. Open Strapi Admin.
2. Go to `Content Manager -> Collection types -> Article`.
3. Click `Create new entry`.
4. Fill required fields:

```text
title
slug
excerpt
coverImage
author
content
tags
seo.metaTitle
seo.metaDescription
```

The public site supports two body editors:

- `contentMarkdown` is the preferred field for Markdown-first editing. Paste
  Markdown directly there; the public site converts headings, paragraphs, lists,
  links, quotes, inline code, bold, italic, and fenced code blocks into the
  article layout.
- `content` is the legacy Blocks editor fallback. Use it only when a draft was
  already authored in Blocks or when Markdown is not suitable.

If both fields are filled, `contentMarkdown` wins on the public site. Keep only
one body field filled for routine editing.

5. Structure the body with Markdown headings:

```text
## H2 for main sections
### H3 for subsections
```

6. Add at least one Tag.
7. Add `relatedArticles` when there are 2-3 useful published articles for the
   same topic, customer problem, technology, or industry.
8. Add additional links when they help the reader continue: service pages, case
   pages, related blog posts, or external source pages.
9. Click Preview.
10. Check the draft article page.
11. Publish the article.
12. Verify the published content on:

```text
/blog
/blog/{slug}
```

## Case Workflow

1. Open Strapi Admin.
2. Go to `Content Manager -> Collection types -> Case`.
3. Click `Create new entry`.
4. Fill required fields:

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
seo
```

5. Use `contentMarkdown` to explain the client context, task, solution, and
   result. `content` remains available as a Blocks fallback. If both fields are
   filled, `contentMarkdown` wins on the public site.
6. Add at least one Tag.
7. Add additional links when useful: related service pages, public project
   links, external references, or relevant blog posts.
8. Click Preview.
9. Check the draft case page.
10. Publish the case.
11. Verify the published content on:

```text
/cases
/cases/{slug}
filter by tag
search by title, description, or tag
```

For legacy migrated projects, keep `legacyProjectId` unchanged unless a
developer confirms the old `/projects/:id` redirect is no longer needed.

## Preview Flow

Preview URL templates are configured in Strapi Admin by an Admin:

```text
Article: {CLIENT_URL}/api/preview?secret={PREVIEW_SECRET}&collection=articles&slug={slug}
Case: {CLIENT_URL}/api/preview?secret={PREVIEW_SECRET}&collection=cases&slug={slug}
```

When preview opens successfully, the site redirects to:

```text
/blog/{slug}
/cases/{slug}
```

Preview checks:

- The draft is visible before publishing.
- The URL uses the expected route and slug.
- The title, excerpt or description, author or client information, cover image,
  body content, tags, and SEO preview data match the draft.
- The table of contents appears for Article pages when the body has `H2`
  headings. In Markdown, use `##` for `H2` and `###` for `H3`.
- Related content and additional links point to the intended pages.
- The page is checked in desktop and mobile viewport sizes.

If preview returns an error, do not publish blindly. Check the edge cases below
and ask an Admin to verify `CLIENT_URL` and `PREVIEW_SECRET` if needed.

## Publish Verification

After publishing an Article:

- Open `/blog` and confirm the article appears in the listing.
- Open `/blog/{slug}` and confirm the detail page loads without draft-mode
  markers.
- Confirm tags are shown and filtering by tag still works.
- Confirm related articles are visible only when configured.
- Confirm the browser title and meta description match the SEO fields.

After publishing a Case:

- Open `/cases` and confirm the case appears in the listing.
- Open `/cases/{slug}` and confirm the detail page loads.
- Test tag filtering.
- Test search by title, description, and tag.
- Confirm additional links and project metadata are correct.
- Confirm the browser title and meta description match the SEO fields.

If the listing or detail page does not update after publication, ask an Admin to
check the Strapi revalidation webhook. The webhook uses
`x-revalidation-secret` and should trigger the Next.js `/api/revalidate`
endpoint.

## Editorial Checklist

Complete this checklist before publishing:

- Title is clear and specific.
- Slug follows the slug rules.
- Excerpt or description explains the page in one or two concise sentences.
- Cover image is attached, or fallback usage is intentional.
- Media is approved, cropped appropriately, and readable on desktop and mobile.
- SEO title is filled.
- SEO description is filled.
- Article body has `H2` headings so the table of contents can be generated.
- Heading order is logical: `##`/`H2` for main sections, `###`/`H3` for
  subsections.
- Internal links open the expected pages.
- External links are correct and useful.
- Tags reuse existing records instead of duplicating names.
- Related content is relevant and already ready for publication.
- Additional links are useful and not placeholders.
- Preview was checked on desktop.
- Preview was checked on mobile.
- Published listing page was checked.
- Published detail page was checked.

## SEO

Fill SEO fields for every published Article and Case:

| Field | Rule |
| --- | --- |
| `seo.metaTitle` | Clear page title, usually close to the content title. |
| `seo.metaDescription` | Human-readable summary that fits search snippets. |
| `coverImage` | Use a meaningful image because it may be reused for social previews or cards. |
| `slug` | Stable canonical URL segment. |

Do not overuse keywords. The title and description should accurately describe
the page.

## Media And Cover Images

Use Strapi Media Library for cover images and content images.

Recommended checks:

- Image is not blurry, dark, or cropped in a way that hides the subject.
- Image works in list cards and detail pages.
- Image has meaningful alternative text when the field is available.
- File name is descriptive and does not contain private customer data.
- Production media is uploaded to the configured storage provider, not to a
  local developer folder.

Fallback cover behavior is acceptable only when intentional. For important
Articles and Cases, attach an approved cover image before publishing.

## Related Content And Links

Use relations and links to help readers move through the site:

- Article `relatedArticles`: add 2-3 related published Articles when there is a
  real topic connection.
- Case tags: use tags that match service, technology, or industry themes.
- Additional links: use only real internal pages or approved external URLs.
- Do not link to unpublished drafts unless the link is only for internal review.

If a related item is not published yet, leave the relation empty and add it
after publication.

## Edge Cases

| Case | What to do |
| --- | --- |
| Duplicate tags | Search existing Tags before creating a new one. Reuse `crm` instead of creating `CRM`, `Crm`, or a translated duplicate. Ask an Editor to merge duplicates later if needed. |
| Slug change after publish | Do not change it directly. Create a redirect task first, then update Strapi only after the redirect is ready. |
| Missing cover image | Publish only if fallback usage is intentional. Otherwise upload an approved cover image and preview again. |
| Fallback cover appears unexpectedly | Check that `coverImage` is saved and published. Reopen preview and confirm the media URL loads. |
| Preview secret failure | Confirm the Preview button uses the configured template and that Admin has set the same `PREVIEW_SECRET` in Strapi and Next.js. Do not share the secret in chat or docs. |
| Draft not visible in preview | Confirm the entry has a slug, the collection in the preview URL is `articles` or `cases`, and the draft was saved before clicking Preview. |
| Markdown body is ignored | Check whether `contentMarkdown` is empty. If it is empty, the public site falls back to `content` Blocks. If both are filled, `contentMarkdown` wins. |
| Markdown preview differs from final page | Strapi's field preview is intentionally lightweight. Always use the public Preview button before publishing. |
| Published page does not update | Wait briefly, then verify `/blog` or `/cases` again. If stale content remains, ask Admin to check the revalidation webhook and its `x-revalidation-secret` header. |
| Related content missing | Confirm related entries are published. The public site hides empty or unavailable related-content blocks. |
| Search/filter misses a new Case | Confirm the Case is published, has Tags, and the listing has refreshed after revalidation. |

## Test Article Checklist

To verify the workflow end to end, create a temporary draft Article:

1. Use a slug such as `test-editor-workflow-article`.
2. Fill all required Article fields.
3. Attach an approved test cover image.
4. Add one existing Tag.
5. Add at least two `H2` sections.
6. Preview on desktop and mobile.
7. Publish.
8. Verify `/blog` and `/blog/test-editor-workflow-article`.
9. Unpublish or delete the test entry after the check if it should not remain
   public.

## Test Case Checklist

To verify the workflow end to end, create a temporary draft Case:

1. Use a slug such as `test-editor-workflow-case`.
2. Fill all required Case fields.
3. Attach an approved test cover image.
4. Add one existing Tag.
5. Fill client, industry, project type, and date.
6. Preview on desktop and mobile.
7. Publish.
8. Verify `/cases`, `/cases/test-editor-workflow-case`, tag filtering, and
   search.
9. Unpublish or delete the test entry after the check if it should not remain
   public.

## See Also

- [Editor guide overview](./README.md)
- [Strapi to Next.js integration](../deployment/strapi-next-integration.md)
- [QA checklist](../QA-CHECKLIST.md)
