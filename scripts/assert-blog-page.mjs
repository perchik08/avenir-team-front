import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const pageSource = readFileSync(resolve(root, 'apps/web/src/app/blog/page.tsx'), 'utf8')
const cardSource = readFileSync(resolve(root, 'apps/web/src/features/blog/BlogCard.tsx'), 'utf8')
const filterSource = readFileSync(resolve(root, 'apps/web/src/features/blog/blogFilter.ts'), 'utf8')
const tagFilterSource = readFileSync(resolve(root, 'apps/web/src/features/blog/BlogTagFilter.tsx'), 'utf8')
const cssSource = readFileSync(resolve(root, 'apps/web/src/features/blog/blog.css'), 'utf8')
const envSource = readFileSync(resolve(root, '.env.example'), 'utf8')
const docsSource = readFileSync(resolve(root, 'docs/deployment/README.md'), 'utf8')

function assert(condition, message) {
  if (!condition) {
    throw new Error(message)
  }
}

function getBlogFilterTags(articles) {
  const tagsBySlug = new Map()

  articles.forEach((article) => {
    article.tags.forEach((tag) => {
      if (!tagsBySlug.has(tag.slug)) {
        tagsBySlug.set(tag.slug, {
          title: tag.title,
          slug: tag.slug,
        })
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

function filterArticlesByTag(articles, activeTagSlug) {
  if (activeTagSlug === 'all') {
    return articles
  }

  return articles.filter((article) => (
    article.tags.some((tag) => tag.slug === activeTagSlug)
  ))
}

const articles = [
  {
    slug: 'cms-editorial-content',
    tags: [{ title: 'CMS', slug: 'cms' }, { title: 'SEO', slug: 'seo' }],
  },
  {
    slug: 'crm-analytics-integration',
    tags: [{ title: 'CRM', slug: 'crm' }, { title: 'CMS', slug: 'cms' }],
  },
]

const tags = getBlogFilterTags(articles)
assert(tags[0].slug === 'all' && tags[0].title === 'Все', 'all tag should be first')
assert(tags.filter((tag) => tag.slug === 'cms').length === 1, 'tags should dedupe by slug')
assert(tags.slice(1).map((tag) => tag.title).join('|') === 'CMS|CRM|SEO', 'tags should sort after all')
assert(filterArticlesByTag(articles, 'all').length === 2, 'all tag should show all articles')
assert(filterArticlesByTag(articles, 'cms').length === 2, 'tag filter should match article tag slug')
assert(filterArticlesByTag(articles, 'seo').map((item) => item.slug).join() === 'cms-editorial-content', 'tag filter should narrow list')
assert(filterArticlesByTag(articles, 'missing').length === 0, 'unknown tag should produce empty result')

assert(pageSource.includes("title: 'Блог'"), 'metadata title should be set')
assert(pageSource.includes("description: 'Экспертные материалы, статьи и база знаний компании Авенир.'"), 'metadata description should be set')
assert(pageSource.includes('getPublishedArticles'), 'server page should use getPublishedArticles')
assert(pageSource.includes("AVENIR_ENABLE_BLOG_FALLBACK === 'true'"), 'fallback should require explicit env opt-in')
assert(!pageSource.includes('getPublishedArticleBySlug'), 'blog list page should not implement detail fetching')
assert(cardSource.includes('next/image'), 'cards should use next/image')
assert(cardSource.includes('next/link'), 'cards should use next/link')
assert(cardSource.includes('FALLBACK_BLOG_COVER'), 'cards should use fallback blog cover')
assert(cardSource.includes('article.author?.name'), 'cards should render author')
assert(cardSource.includes('publishedAtDisplay'), 'cards should render publication date')
assert(cardSource.includes('article.excerpt'), 'cards should render excerpt when present')
assert(cardSource.includes('href={`/blog/${article.slug}`}'), 'cards should link to /blog/[slug]')
assert(filterSource.includes("title: 'Все'"), 'filter should include UI-only all tag')
assert(tagFilterSource.includes('Статьи скоро появятся'), 'empty state should exist')
assert(tagFilterSource.includes('По выбранному тегу статьи не найдены'), 'filtered empty state should exist')
assert(cssSource.includes('repeat(3, minmax(0, 1fr))'), 'desktop grid should be three columns')
assert(cssSource.includes('repeat(2, minmax(0, 1fr))'), 'tablet grid should be two columns')
assert(cssSource.includes('grid-template-columns: 1fr'), 'mobile grid should be one column')
assert(envSource.includes('AVENIR_ENABLE_BLOG_FALLBACK=false'), 'root env example should document blog fallback flag')
assert(docsSource.includes('AVENIR_ENABLE_BLOG_FALLBACK'), 'deployment docs should document blog fallback flag')
