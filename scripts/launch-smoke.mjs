import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const siteUrl = process.env.AVENIR_LAUNCH_SITE_URL || process.env.AVENIR_SMOKE_BASE_URL
const cmsUrl = process.env.AVENIR_LAUNCH_CMS_URL
const articleSlug = process.env.AVENIR_LAUNCH_BLOG_SLUG
const caseSlug = process.env.AVENIR_LAUNCH_CASE_SLUG
const legacyProjectId = process.env.AVENIR_LAUNCH_LEGACY_PROJECT_ID || '1'
const revalidationSecret = process.env.AVENIR_LAUNCH_REVALIDATION_SECRET

const staticRoutes = [
  '/',
  '/about',
  '/team',
  '/services/websites',
  '/cases',
  '/blog',
  '/terms',
  '/privacy',
  '/sitemap.xml',
  '/robots.txt',
]

function read(path) {
  return readFileSync(path, 'utf8')
}

function requireDocPhrase(path, phrase) {
  assert.ok(read(path).includes(phrase), `${path} must include ${phrase}`)
}

function buildUrl(baseUrl, path) {
  return new URL(path, baseUrl).toString()
}

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15_000)

  try {
    return await fetch(url, {
      redirect: options.redirect,
      method: options.method,
      headers: options.headers,
      body: options.body,
      signal: controller.signal,
    })
  } finally {
    clearTimeout(timeout)
  }
}

async function expectStatus(baseUrl, path, expectedStatus = 200) {
  const response = await fetchWithTimeout(buildUrl(baseUrl, path))
  assert.equal(response.status, expectedStatus, `${path} must return ${expectedStatus}`)
  return response.text()
}

function redirectLocationPath(location, baseUrl) {
  assert.ok(location, 'redirect response must include location header')
  return new URL(location, baseUrl).pathname
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

async function assertRedirect(baseUrl, path) {
  const response = await fetchWithTimeout(buildUrl(baseUrl, path), { redirect: 'manual' })
  assert.ok([301, 308].includes(response.status), `${path} must redirect permanently`)

  const targetPath = redirectLocationPath(response.headers.get('location'), baseUrl)
  assert.ok(targetPath === '/cases' || targetPath.startsWith('/cases/'), `${path} must redirect to /cases`)
}

async function assertImagesLoad(baseUrl, path, html) {
  const matches = [...html.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)]
    .map((match) => match[1])
    .filter((src) => src && !src.startsWith('data:'))
    .slice(0, 5)

  for (const src of matches) {
    const imageUrl = new URL(src, buildUrl(baseUrl, path)).toString()
    let response = await fetchWithTimeout(imageUrl, { method: 'HEAD' })
    if (response.status === 405) {
      response = await fetchWithTimeout(imageUrl)
    }
    assert.ok(response.ok, `${imageUrl} image must load`)
  }
}

async function runSiteSmoke(baseUrl) {
  for (const route of staticRoutes) {
    const html = await expectStatus(baseUrl, route)
    if (!route.endsWith('.xml') && !route.endsWith('.txt')) {
      await assertImagesLoad(baseUrl, route, html)
    }
  }

  if (caseSlug) {
    await expectStatus(baseUrl, `/cases/${caseSlug}`)
  } else {
    console.log('Skipping case detail smoke; set AVENIR_LAUNCH_CASE_SLUG to verify /cases/[slug]')
  }

  if (articleSlug) {
    await expectStatus(baseUrl, `/blog/${articleSlug}`)
  } else {
    console.log('Skipping article detail smoke; set AVENIR_LAUNCH_BLOG_SLUG to verify /blog/[slug]')
  }

  await assertRedirect(baseUrl, '/projects')
  await assertRedirect(baseUrl, `/projects/${legacyProjectId}`)

  const sitemap = await expectStatus(baseUrl, '/sitemap.xml')
  assert.match(sitemap, /\/blog/, 'sitemap must include /blog')
  assert.match(sitemap, /\/cases/, 'sitemap must include /cases')
  if (caseSlug) {
    assert.match(sitemap, new RegExp(`/cases/${escapeRegExp(caseSlug)}`), 'sitemap must include sample case')
  }
  if (articleSlug) {
    assert.match(sitemap, new RegExp(`/blog/${escapeRegExp(articleSlug)}`), 'sitemap must include sample article')
  }

  const robots = await expectStatus(baseUrl, '/robots.txt')
  assert.match(robots, /sitemap/i, 'robots.txt must link sitemap')

  const invalidPreview = await fetchWithTimeout(
    buildUrl(baseUrl, `/api/preview?secret=invalid&collection=articles&slug=${articleSlug || 'launch-smoke'}`),
    { redirect: 'manual' },
  )
  assert.equal(invalidPreview.status, 401, 'invalid preview secret must be rejected')

  const invalidRevalidation = await fetchWithTimeout(buildUrl(baseUrl, '/api/revalidate'), {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-revalidation-secret': 'invalid',
    },
    body: JSON.stringify({ model: 'article', slug: articleSlug || 'launch-smoke' }),
  })
  assert.equal(invalidRevalidation.status, 401, 'invalid revalidation secret must be rejected')

  if (revalidationSecret) {
    const validRevalidation = await fetchWithTimeout(buildUrl(baseUrl, '/api/revalidate'), {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-revalidation-secret': revalidationSecret,
      },
      body: JSON.stringify({ model: articleSlug ? 'article' : 'case', slug: articleSlug || caseSlug || 'launch-smoke' }),
    })
    assert.ok(validRevalidation.ok, 'valid revalidation webhook must return success')
  } else {
    console.log('Skipping valid revalidation smoke; set AVENIR_LAUNCH_REVALIDATION_SECRET in the operator shell')
  }
}

async function runCmsSmoke(baseUrl) {
  await expectStatus(baseUrl, '/_health')
}

function runStaticSelfCheck() {
  requireDocPhrase('docs/deployment/launch-cutover-monitoring.md', 'Pre-launch sign-off')
  requireDocPhrase('docs/deployment/launch-cutover-monitoring.md', '24-72 Hour Monitoring Window')
  requireDocPhrase('docs/deployment/launch-cutover-monitoring.md', 'Rollback')
  requireDocPhrase('docs/deployment/launch-cutover-monitoring.md', '/projects')
  requireDocPhrase('docs/QA-CHECKLIST.md', 'Launch Cutover QA')
}

if (!siteUrl && !cmsUrl) {
  runStaticSelfCheck()
  console.log('Launch smoke self-check passed; set AVENIR_LAUNCH_SITE_URL and AVENIR_LAUNCH_CMS_URL for live smoke')
} else {
  if (siteUrl) {
    await runSiteSmoke(siteUrl)
    console.log(`Launch site smoke passed for ${siteUrl}`)
  }

  if (cmsUrl) {
    await runCmsSmoke(cmsUrl)
    console.log(`Launch CMS smoke passed for ${cmsUrl}`)
  }
}
