import { readFileSync } from 'node:fs'

const files = {
  page: 'apps/web/src/app/cases/[slug]/page.tsx',
  detail: 'apps/web/src/features/cases/CaseDetailPage.tsx',
  meta: 'apps/web/src/features/cases/CaseMeta.tsx',
  breadcrumbs: 'apps/web/src/components/navigation/Breadcrumbs.tsx',
  queries: 'apps/web/src/lib/strapi/queries.ts',
  fallback: 'apps/web/src/features/cases/localCaseFallback.ts',
}

function read(path) {
  return readFileSync(path, 'utf8')
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message)
  }
}

const page = read(files.page)
const detail = read(files.detail)
const meta = read(files.meta)
const breadcrumbs = read(files.breadcrumbs)
const queries = read(files.queries)
const fallback = read(files.fallback)

assert(page.includes('export async function generateStaticParams()'), 'case detail route must export generateStaticParams')
assert(page.includes('getCaseSlugs('), 'generateStaticParams must use getCaseSlugs')
assert(page.includes('export async function generateMetadata'), 'case detail route must export generateMetadata')
assert(page.includes("title: 'Кейс не найден'"), 'unknown slug metadata must use "Кейс не найден"')
assert(page.includes('openGraph'), 'case metadata must include Open Graph data')
assert(page.includes('item.seo?.ogImageUrl ?? item.coverImage.url ?? FALLBACK_CASE_COVER'), 'metadata must fallback from SEO OG image to cover image')
assert(page.includes('notFound()'), 'missing case must call notFound')
assert(page.includes("process.env.AVENIR_ENABLE_CASES_FALLBACK === 'true'"), 'detail fallback must be explicitly env-gated')

assert(queries.includes('export async function getCaseSlugs'), 'queries must export getCaseSlugs')
assert(queries.includes("fields: ['slug']"), 'getCaseSlugs must request only slug fields')
assert(queries.includes("status: 'published'"), 'getCaseSlugs must request published cases')

assert(detail.includes('<Breadcrumbs'), 'CaseDetailPage must render Breadcrumbs')
assert(detail.includes("{ label: 'Главная', href: '/' }"), 'breadcrumbs must include home link')
assert(detail.includes("{ label: 'Кейсы', href: '/cases' }"), 'breadcrumbs must include cases link')
assert(detail.includes('<RichTextRenderer content={item.content} />'), 'case content must use shared RichTextRenderer')
assert(detail.includes('FALLBACK_CASE_COVER'), 'case detail must use fallback cover image')
assert(detail.includes('<CaseMeta item={item} />'), 'case detail must render CaseMeta')
assert(detail.includes('item.gallery.map'), 'case detail must render gallery images when present')
assert(detail.includes('item.links.map'), 'case detail must render additional links/materials when present')
assert(detail.includes('href="/cases"'), 'case detail must include a back link to /cases')

assert(meta.includes('clientName') && meta.includes('industry') && meta.includes('projectType') && meta.includes('date'), 'CaseMeta must include available case meta fields')
assert(breadcrumbs.includes('aria-label="Хлебные крошки"'), 'Breadcrumbs must expose a breadcrumbs aria-label')
assert(breadcrumbs.includes('aria-current'), 'Breadcrumbs must mark current page')

assert(fallback.includes('localCaseDetailFallback'), 'known slug fallback detail data must exist for local smoke')
assert(fallback.includes('getLocalCaseDetailFallbackBySlug'), 'known slug detail fallback lookup must exist')

assert(!detail.includes('.attributes'), 'UI must not read raw Strapi attributes')
assert(!detail.includes('documentId'), 'UI must not expose raw Strapi documentId')
assert(!page.includes('populate=*'), 'page must not use raw populate=*')

console.log('case detail assertions passed')
