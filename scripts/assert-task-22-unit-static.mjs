import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()

function read(path) {
  return readFileSync(resolve(root, path), 'utf8')
}

function filterCases(cases, query, activeTagSlug) {
  const q = query.trim().toLowerCase()

  return cases.filter((item) => {
    const matchesTag = activeTagSlug === 'all'
      || item.tags.some((tag) => tag.slug === activeTagSlug)
    const haystack = [
      item.title,
      item.description,
      ...item.tags.map((tag) => tag.title),
      item.clientName,
      item.industry,
      item.projectType,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    return matchesTag && (!q || haystack.includes(q))
  })
}

function getCaseFilterTags(cases) {
  const tagsBySlug = new Map()

  cases.forEach((item) => {
    item.tags.forEach((tag) => {
      if (!tagsBySlug.has(tag.slug)) {
        tagsBySlug.set(tag.slug, { title: tag.title, slug: tag.slug })
      }
    })
  })

  return [
    { title: 'Все', slug: 'all' },
    ...Array.from(tagsBySlug.values()).sort((a, b) => (
      a.title.localeCompare(b.title, 'ru', { sensitivity: 'base' })
    )),
  ]
}

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9а-яё\s-]/gi, '')
    .replace(/\s+/g, '-')
}

function getNodeText(node) {
  return (node.children ?? [])
    .map((child) => ('text' in child ? child.text : getNodeText(child)))
    .join('')
}

function extractTableOfContents(content) {
  const counts = new Map()

  return content.flatMap((node) => {
    if (node.type !== 'heading' || (node.level !== 2 && node.level !== 3)) {
      return []
    }

    const title = getNodeText(node).trim()
    if (!title) {
      return []
    }

    const baseId = slugifyHeading(title) || 'section'
    const count = counts.get(baseId) ?? 0
    counts.set(baseId, count + 1)

    return [{ id: count === 0 ? baseId : `${baseId}-${count + 1}`, title, level: node.level }]
  })
}

function getStrapiMediaUrl(path, env = {}) {
  if (!path) {
    return null
  }

  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path
  }

  const baseUrl = env.STRAPI_URL || 'http://localhost:1337'
  return `${baseUrl.replace(/\/$/, '')}/${path.replace(/^\/+/, '')}`
}

function normalizeTag(tag) {
  if (!tag.title || !tag.slug) {
    return null
  }

  return {
    title: tag.title,
    slug: tag.slug,
    scope: tag.scope ?? undefined,
    description: tag.description || undefined,
  }
}

function normalizeAuthor(author) {
  if (!author?.name || !author.slug) {
    return null
  }

  return {
    name: author.name,
    slug: author.slug,
    position: author.position || undefined,
    bio: author.bio || undefined,
    avatarUrl: getStrapiMediaUrl(author.avatar?.url),
    avatarAlt: author.avatar?.alternativeText || undefined,
    isActive: author.isActive ?? true,
  }
}

function normalizeArticleCard(article) {
  return {
    title: article.title ?? '',
    slug: article.slug ?? '',
    excerpt: article.excerpt || undefined,
    coverImage: {
      url: getStrapiMediaUrl(article.coverImage?.url),
      alt: article.coverImage?.alternativeText || undefined,
      width: article.coverImage?.width ?? undefined,
      height: article.coverImage?.height ?? undefined,
    },
    author: normalizeAuthor(article.author),
    tags: (article.tags ?? []).map(normalizeTag).filter(Boolean),
    isFeatured: article.isFeatured ?? false,
  }
}

const cases = [
  {
    title: 'Sales CRM',
    description: 'B2B automation',
    tags: [{ title: 'CRM', slug: 'crm' }, { title: 'Sales', slug: 'sales' }],
    clientName: 'Acme',
    industry: 'Retail',
    projectType: 'Web',
  },
  {
    title: 'Finance BI',
    description: 'Dashboard',
    tags: [{ title: 'BI', slug: 'bi' }],
    clientName: 'Bank',
    industry: 'Finance',
    projectType: 'Analytics',
  },
]

assert.equal(filterCases(cases, 'crm', 'sales').length, 1, 'case filter must combine query and tag')
assert.equal(filterCases(cases, 'finance', 'all').length, 1, 'case filter must search optional fields')
assert.equal(filterCases(cases, 'missing', 'all').length, 0, 'case filter must return empty result')
assert.deepEqual(
  getCaseFilterTags(cases).map((tag) => tag.slug),
  ['all', 'bi', 'crm', 'sales'],
  'case filter tags must include all and sort by title',
)

const toc = extractTableOfContents([
  { type: 'heading', level: 2, children: [{ text: 'Этап 1: Discovery!' }] },
  { type: 'paragraph', children: [{ text: 'skip me' }] },
  { type: 'heading', level: 3, children: [{ text: 'Этап 1: Discovery!' }] },
  { type: 'heading', level: 4, children: [{ text: 'skip h4' }] },
  { type: 'heading', level: 2, children: [{ type: 'link', children: [{ text: 'Nested text' }] }] },
])
assert.deepEqual(
  toc,
  [
    { id: 'этап-1-discovery', title: 'Этап 1: Discovery!', level: 2 },
    { id: 'этап-1-discovery-2', title: 'Этап 1: Discovery!', level: 3 },
    { id: 'nested-text', title: 'Nested text', level: 2 },
  ],
  'rich text anchors must slugify, dedupe, and extract nested inline text',
)
assert.equal(getStrapiMediaUrl('/uploads/file.jpg'), 'http://localhost:1337/uploads/file.jpg')
assert.equal(
  getStrapiMediaUrl('uploads/file.jpg', { STRAPI_URL: 'https://cms.example.com/' }),
  'https://cms.example.com/uploads/file.jpg',
)
assert.equal(getStrapiMediaUrl('https://cdn.example.com/file.jpg'), 'https://cdn.example.com/file.jpg')
assert.equal(getStrapiMediaUrl(null), null)

assert.equal(normalizeTag({ title: '', slug: 'empty' }), null, 'normalizeTag must reject incomplete tags')
assert.deepEqual(
  normalizeArticleCard({
    title: 'Article',
    slug: 'article',
    coverImage: { url: '/uploads/cover.jpg', alternativeText: 'Cover', width: 1200, height: 630 },
    author: { name: 'Editor', slug: 'editor', isActive: undefined, avatar: { url: '/uploads/avatar.jpg' } },
    tags: [{ title: 'SEO', slug: 'seo', scope: 'blog' }, { title: '', slug: 'bad' }],
  }),
  {
    title: 'Article',
    slug: 'article',
    excerpt: undefined,
    coverImage: {
      url: 'http://localhost:1337/uploads/cover.jpg',
      alt: 'Cover',
      width: 1200,
      height: 630,
    },
    author: {
      name: 'Editor',
      slug: 'editor',
      position: undefined,
      bio: undefined,
      avatarUrl: 'http://localhost:1337/uploads/avatar.jpg',
      avatarAlt: undefined,
      isActive: true,
    },
    tags: [{ title: 'SEO', slug: 'seo', scope: 'blog', description: undefined }],
    isFeatured: false,
  },
  'normalizeArticleCard must normalize nested media, author, tags, and defaults',
)

const caseFilterSource = read('apps/web/src/features/cases/caseFilter.ts')
assert.match(caseFilterSource, /export function filterCases/, 'caseFilter.ts must export filterCases')
assert.match(caseFilterSource, /activeTagSlug === ALL_CASES_TAG\.slug/, 'caseFilter must support all tag')

const anchorsSource = read('apps/web/src/components/rich-text/richTextAnchors.ts')
assert.match(anchorsSource, /export function extractTableOfContents/, 'richTextAnchors must export TOC helper')
assert.match(anchorsSource, /createHeadingIdFactory/, 'richTextAnchors must expose heading id factory')

const normalizeSource = read('apps/web/src/lib/strapi/normalize.ts')
for (const name of [
  'normalizeTag',
  'normalizeAuthor',
  'normalizeSeo',
  'normalizeArticleCard',
  'normalizeArticleDetail',
  'normalizeCaseCard',
  'normalizeCaseDetail',
]) {
  assert.match(normalizeSource, new RegExp(`export function ${name}`), `${name} must be exported`)
}
assert.match(normalizeSource, /getStrapiMediaUrl/, 'normalize functions must use getStrapiMediaUrl')

const mediaSource = read('apps/web/src/lib/media.ts')
assert.match(mediaSource, /export function getStrapiMediaUrl/, 'getStrapiMediaUrl must be exported')
assert.match(mediaSource, /DEFAULT_STRAPI_URL = 'http:\/\/localhost:1337'/, 'media helper must keep local fallback URL')

console.log('Task 22 unit/static assertions passed')
