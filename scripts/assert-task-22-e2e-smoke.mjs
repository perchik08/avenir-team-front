import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const baseUrl = process.env.AVENIR_SMOKE_BASE_URL

function read(path) {
  return readFileSync(resolve(root, path), 'utf8')
}

function assertIncludes(source, expected, label) {
  assert.ok(source.includes(expected), `${label} must include ${expected}`)
}

async function fetchPath(path, expectedStatus = 200) {
  const response = await fetch(new URL(path, baseUrl))
  assert.equal(response.status, expectedStatus, `${path} must return ${expectedStatus}`)
  return response.text()
}

async function runHttpSmoke() {
  const home = await fetchPath('/')
  assert.match(home, /<h1|Avenir|Авенир/i, '/ must render primary content')

  const cases = await fetchPath('/cases')
  assert.match(cases, /Кейсы|cases/i, '/cases must render cases content')
  assert.match(await fetchPath('/cases?search=crm'), /Кейсы|cases/i, '/cases search URL must render')
  assert.match(await fetchPath('/cases?tag=crm'), /Кейсы|cases/i, '/cases tag URL must render')
  assert.match(await fetchPath('/cases/sales-automation-b2b'), /Sales Automation B2B|Кейс/i, 'case detail must render')
  await fetchPath('/cases/not-a-real-case-slug', 404)

  const blog = await fetchPath('/blog')
  assert.match(blog, /Блог|blog/i, '/blog must render blog content')
  assert.match(await fetchPath('/blog/digital-product-discovery'), /Discovery|Блог|Article/i, 'blog detail must render')
  await fetchPath('/blog/not-a-real-blog-slug', 404)

  const projectsResponse = await fetch(new URL('/projects', baseUrl), { redirect: 'manual' })
  assert.ok([301, 308].includes(projectsResponse.status), '/projects must redirect permanently')
  assert.equal(projectsResponse.headers.get('location'), '/cases', '/projects redirect target must be /cases')
}

function runStaticSmoke() {
  const homeRoute = read('apps/web/src/app/page.tsx')
  const casesRoute = read('apps/web/src/app/cases/page.tsx')
  const caseDetailRoute = read('apps/web/src/app/cases/[slug]/page.tsx')
  const blogRoute = read('apps/web/src/app/blog/page.tsx')
  const blogDetailRoute = read('apps/web/src/app/blog/[slug]/page.tsx')
  const casesFilters = read('apps/web/src/features/cases/CasesFilters.tsx')
  const nextConfig = read('apps/web/next.config.ts')
  const caseFallback = read('apps/web/src/features/cases/localCaseFallback.ts')
  const blogFallback = read('apps/web/src/features/blog/localBlogFallback.ts')

  assertIncludes(homeRoute, 'HomeLanding', '/ route')
  assertIncludes(casesRoute, 'getPublishedCases', '/cases route')
  assertIncludes(casesFilters, 'type="search"', 'cases search smoke')
  assertIncludes(casesFilters, 'aria-pressed', 'cases tag filter smoke')
  assertIncludes(caseDetailRoute, 'notFound()', 'case unknown slug smoke')
  assertIncludes(caseDetailRoute, 'getPublishedCaseBySlug', 'case detail smoke')
  assertIncludes(blogRoute, 'getPublishedArticles', '/blog route')
  assertIncludes(blogDetailRoute, 'notFound()', 'blog unknown slug smoke')
  assertIncludes(blogDetailRoute, 'getPublishedArticleBySlug', 'blog detail smoke')
  assertIncludes(nextConfig, "source: '/projects'", 'projects redirect smoke')
  assertIncludes(nextConfig, "destination: '/cases'", 'projects redirect smoke')
  assertIncludes(caseFallback, "slug: 'sales-automation-b2b'", 'case fallback smoke slug')
  assertIncludes(blogFallback, "slug: 'digital-product-discovery'", 'blog fallback smoke slug')
}

if (baseUrl) {
  await runHttpSmoke()
  console.log(`Task 22 HTTP smoke assertions passed for ${baseUrl}`)
} else {
  runStaticSmoke()
  console.log('Task 22 static E2E smoke assertions passed; set AVENIR_SMOKE_BASE_URL for live HTTP smoke')
}
