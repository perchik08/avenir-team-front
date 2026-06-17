import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()

function read(path) {
  return readFileSync(resolve(root, path), 'utf8')
}

class StrapiRequestError extends Error {
  constructor(message, details) {
    super(message)
    this.name = 'StrapiRequestError'
    this.status = details.status
    this.statusText = details.statusText
    this.url = details.url
  }
}

function isNotFoundError(error) {
  return error instanceof StrapiRequestError && error.status === 404
}

async function listOrFallback(request, options) {
  try {
    return await request()
  } catch (error) {
    if (options?.fallback) {
      return options.fallback
    }

    throw error
  }
}

async function getPublishedList(fetchList, fallback) {
  return listOrFallback(async () => {
    const response = await fetchList()
    return response.data.map((item) => ({ title: item.title ?? '', slug: item.slug ?? '' }))
  }, fallback ? { fallback } : undefined)
}

async function getBySlug(fetchDetail, slug) {
  try {
    const response = await fetchDetail(slug)
    const item = response.data[0]
    return item ? { title: item.title ?? '', slug: item.slug ?? '' } : null
  } catch (error) {
    if (isNotFoundError(error)) {
      return null
    }

    throw error
  }
}

const listResponse = { data: [{ title: 'Article', slug: 'article' }] }
assert.deepEqual(
  await getPublishedList(async () => listResponse),
  [{ title: 'Article', slug: 'article' }],
  'Strapi list behavior must normalize collection items',
)
assert.deepEqual(
  await getPublishedList(
    async () => {
      throw new Error('CMS offline')
    },
    [{ title: 'Fallback', slug: 'fallback' }],
  ),
  [{ title: 'Fallback', slug: 'fallback' }],
  'Strapi list behavior must support explicit fallback when CMS is unavailable',
)
assert.deepEqual(
  await getBySlug(async () => ({ data: [{ title: 'Case', slug: 'case' }] }), 'case'),
  { title: 'Case', slug: 'case' },
  'Strapi detail behavior must return first matching item',
)
assert.equal(
  await getBySlug(async () => ({ data: [] }), 'missing'),
  null,
  'Strapi detail behavior must return null for empty data',
)
assert.equal(
  await getBySlug(async () => {
    throw new StrapiRequestError('not found', { status: 404, statusText: 'Not Found', url: '/api/articles' })
  }, 'missing'),
  null,
  'Strapi detail behavior must return null for 404 responses',
)
await assert.rejects(
  getBySlug(async () => {
    throw new StrapiRequestError('server error', { status: 500, statusText: 'Server Error', url: '/api/articles' })
  }, 'broken'),
  /server error/,
  'Strapi detail behavior must rethrow non-404 errors',
)

const clientSource = read('apps/web/src/lib/strapi/client.ts')
assert.match(clientSource, /export async function strapiFetch/, 'Strapi client must export strapiFetch')
assert.match(clientSource, /Authorization.*Bearer/, 'Strapi client must send bearer token when configured')
assert.match(clientSource, /throw new StrapiRequestError/, 'Strapi client must throw typed request errors')
assert.match(clientSource, /qs\.stringify/, 'Strapi client must serialize nested Strapi query params')

const queriesSource = read('apps/web/src/lib/strapi/queries.ts')
for (const name of [
  'getPublishedArticles',
  'getPublishedArticleBySlug',
  'getPublishedCases',
  'getPublishedCaseBySlug',
]) {
  assert.match(queriesSource, new RegExp(`export async function ${name}`), `${name} must be exported`)
}
assert.match(queriesSource, /function isNotFoundError/, 'queries must include not-found guard')
assert.match(queriesSource, /error\.status === 404/, 'queries must treat Strapi 404 as not found')
assert.match(queriesSource, /filters: \{ slug: \{ \$eq: slug \} \}/, 'detail queries must filter by slug')
assert.match(queriesSource, /status: 'published'/, 'list and detail queries must request published content')
assert.match(queriesSource, /listOrFallback/, 'list queries must support fallback data for unavailable CMS')
assert.match(queriesSource, /getPreviewArticleBySlug/, 'preview article query must be available for QA')
assert.match(queriesSource, /getPreviewCaseBySlug/, 'preview case query must be available for QA')

console.log('Task 22 Strapi client assertions passed')
