import { readFileSync, existsSync } from 'node:fs'

function read(path) {
  return readFileSync(path, 'utf8')
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message)
  }
}

const sitemapPath = 'apps/web/src/app/sitemap.ts'
const robotsPath = 'apps/web/src/app/robots.ts'
const jsonLdPath = 'apps/web/src/components/seo/JsonLd.tsx'
const articlePagePath = 'apps/web/src/features/blog/ArticlePage.tsx'
const casePagePath = 'apps/web/src/features/cases/CaseDetailPage.tsx'
const articleRoutePath = 'apps/web/src/app/blog/[slug]/page.tsx'
const caseRoutePath = 'apps/web/src/app/cases/[slug]/page.tsx'

for (const path of [sitemapPath, robotsPath, jsonLdPath]) {
  assert(existsSync(path), `${path} must exist`)
}

const sitemap = read(sitemapPath)
assert(sitemap.includes("import type { MetadataRoute } from 'next'"), 'sitemap must use MetadataRoute')
assert(sitemap.includes("'/cases'") && sitemap.includes("'/blog'"), 'sitemap must include cases and blog routes')
assert(sitemap.includes("'/about'") && sitemap.includes("'/services/commercial'"), 'sitemap must include key static routes')
assert(sitemap.includes('getCaseSitemapItems') && sitemap.includes('getArticleSitemapItems'), 'sitemap must use dynamic CMS helpers')
assert(sitemap.includes('AVENIR_ENABLE_CASES_FALLBACK') && sitemap.includes('AVENIR_ENABLE_BLOG_FALLBACK'), 'sitemap fallback must be gated')
assert(sitemap.includes('absoluteUrl(`/cases/${item.slug}`)') && sitemap.includes('absoluteUrl(`/blog/${item.slug}`)'), 'sitemap must include dynamic case/article URLs')

const queries = read('apps/web/src/lib/strapi/queries.ts')
assert(queries.includes('export async function getCaseSitemapItems'), 'case sitemap helper missing')
assert(queries.includes('export async function getArticleSitemapItems'), 'article sitemap helper missing')
assert(queries.includes("fields: ['slug', 'updatedAt']"), 'sitemap helpers must use explicit fields')

const robots = read(robotsPath)
assert(robots.includes('sitemap: absoluteUrl') && robots.includes('/sitemap.xml'), 'robots must include sitemap URL')
assert(robots.includes("disallow: ['/api/', '/admin/']"), 'robots must disallow api and admin')
assert(!robots.includes('/_next/'), 'robots must not block /_next/')

const jsonLd = read(jsonLdPath)
assert(jsonLd.includes('application/ld+json'), 'JSON-LD helper must render ld+json script')
assert(jsonLd.includes('JSON.stringify'), 'JSON-LD helper must use JSON.stringify')
assert(jsonLd.includes('dangerouslySetInnerHTML'), 'JSON-LD helper must explicitly inject JSON-LD')

const articlePage = read(articlePagePath)
assert(articlePage.includes("'@type': 'Article'"), 'article detail must include Article JSON-LD')
assert(articlePage.includes('buildBreadcrumbList'), 'article detail must include BreadcrumbList JSON-LD')
assert(articlePage.includes('mainEntityOfPage'), 'article JSON-LD must include mainEntityOfPage')
assert(articlePage.includes('datePublished') && articlePage.includes('dateModified'), 'article JSON-LD must include dates')

const casePage = read(casePagePath)
assert(casePage.includes("'@type': 'CreativeWork'"), 'case detail must include CreativeWork JSON-LD')
assert(casePage.includes('buildBreadcrumbList'), 'case detail must include BreadcrumbList JSON-LD')
assert(casePage.includes('mainEntityOfPage'), 'case JSON-LD must include mainEntityOfPage')

const articleRoute = read(articleRoutePath)
const caseRoute = read(caseRoutePath)
assert(articleRoute.includes('alternates: { canonical }'), 'article metadata canonical missing')
assert(articleRoute.includes('url: canonical'), 'article Open Graph URL missing')
assert(caseRoute.includes('alternates: { canonical }'), 'case metadata canonical missing')
assert(caseRoute.includes('url: canonical'), 'case Open Graph URL missing')

for (const path of [
  'apps/web/src/app/page.tsx',
  'apps/web/src/app/about/page.tsx',
  'apps/web/src/app/cases/page.tsx',
  'apps/web/src/app/blog/page.tsx',
  'apps/web/src/app/team/page.tsx',
  'apps/web/src/app/terms/page.tsx',
  'apps/web/src/app/privacy/page.tsx',
]) {
  assert(read(path).includes('alternates:'), `${path} must define canonical metadata`)
}

console.log('SEO task assertions passed')
