import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();

function read(path) {
  const fullPath = join(root, path);
  if (!existsSync(fullPath)) {
    throw new Error(`Missing required file: ${path}`);
  }
  return readFileSync(fullPath, 'utf8');
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function assertIncludes(path, expected) {
  const contents = read(path);
  const missing = expected.filter((value) => !contents.includes(value));
  assert(missing.length === 0, `${path} is missing: ${missing.join(', ')}`);
  return contents;
}

const previewRoute = assertIncludes('apps/web/src/app/api/preview/route.ts', [
  "import { draftMode } from 'next/headers'",
  'process.env.PREVIEW_SECRET',
  'secret !== expectedSecret',
  "collection === 'articles'",
  "value === 'cases'",
  'getPreviewArticleBySlug',
  'getPreviewCaseBySlug',
  'draft.enable()',
  'NextResponse.redirect',
  '/blog/',
  '/cases/',
]);

assert(
  previewRoute.indexOf('secret !== expectedSecret') < previewRoute.indexOf('draft.enable()'),
  'Preview secret validation must happen before enabling draft mode.',
);
assert(
  previewRoute.indexOf('getPreviewArticleBySlug') < previewRoute.indexOf('draft.enable()'),
  'Preview target lookup must happen before enabling draft mode.',
);
assert(
  previewRoute.includes("{ status: 401 }"),
  'Preview route must return 401 for invalid secrets.',
);

const revalidateRoute = assertIncludes('apps/web/src/app/api/revalidate/route.ts', [
  "import { revalidateTag } from 'next/cache'",
  'export async function POST',
  'process.env.REVALIDATION_SECRET',
  "request.headers.get('x-revalidation-secret')",
  "{ status: 401 }",
  "revalidateTag(tag, 'max')",
  'resolveRevalidationTarget',
  'buildRevalidationPlan',
]);

assert(
  !/export\s+async\s+function\s+GET/.test(revalidateRoute),
  'Revalidation route must not expose GET.',
);

assertIncludes('apps/web/src/app/api/revalidate/revalidation.ts', [
  "model === 'article'",
  "model === 'articles'",
  "model === 'api::article.article'",
  "model === 'case'",
  "model === 'cases'",
  "model === 'api::case.case'",
  'root.documentId',
  'root.document_id',
  'entry.documentId',
  'entry.document_id',
  "tags.add('articles')",
  'tags.add(`article:${target.slug}`)',
  "tags.add('cases')",
  'tags.add(`case:${target.slug}`)',
  "new Set<string>(['sitemap'])",
  "paths.add('/blog')",
  'paths.add(`/blog/${target.slug}`)',
  "paths.add('/cases')",
  'paths.add(`/cases/${target.slug}`)',
]);

const queries = assertIncludes('apps/web/src/lib/strapi/queries.ts', [
  'getPreviewArticleBySlug',
  'getPreviewCaseBySlug',
  'getArticleSlugByDocumentId',
  'getCaseSlugByDocumentId',
  "type ContentStatus = 'published' | 'draft'",
  "status === 'published'",
  "cache: 'no-store'",
  "{ tags: ['articles', `article:${slug}`] }",
  "{ tags: ['cases', `case:${slug}`] }",
  "{ tags: ['sitemap', 'articles'] }",
  "{ tags: ['sitemap', 'cases'] }",
]);

assert(
  queries.includes("status === 'published'\n        ? { tags: ['articles', `article:${slug}`] }\n        : noStoreOptions()")
    && queries.includes("status === 'published'\n        ? { tags: ['cases', `case:${slug}`] }\n        : noStoreOptions()"),
  'Draft detail queries must use no-store instead of cache tags.',
);

assertIncludes('apps/web/src/app/blog/[slug]/page.tsx', [
  "import { draftMode } from 'next/headers'",
  'getPreviewArticleBySlug',
  'const { isEnabled } = await draftMode()',
  'getArticleBySlug(slug, isEnabled)',
]);

assertIncludes('apps/web/src/app/cases/[slug]/page.tsx', [
  "import { draftMode } from 'next/headers'",
  'getPreviewCaseBySlug',
  'const { isEnabled } = await draftMode()',
  'getCaseBySlug(slug, isEnabled)',
]);

for (const path of [
  'apps/cms/README.md',
  'docs/deployment/strapi-next-integration.md',
  'docs/editor-guide/README.md',
]) {
  assertIncludes(path, [
    '{CLIENT_URL}/api/preview?secret={PREVIEW_SECRET}&collection=articles&slug={slug}',
    '{CLIENT_URL}/api/preview?secret={PREVIEW_SECRET}&collection=cases&slug={slug}',
  ]);
}

console.log('preview and revalidation assertions passed');
