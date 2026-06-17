import { readFileSync } from 'node:fs'

const files = {
  route: 'apps/web/src/app/blog/[slug]/page.tsx',
  articlePage: 'apps/web/src/features/blog/ArticlePage.tsx',
  articleHeader: 'apps/web/src/features/blog/ArticleHeader.tsx',
  additionalLinks: 'apps/web/src/features/blog/AdditionalLinks.tsx',
  relatedArticles: 'apps/web/src/features/blog/RelatedArticles.tsx',
  queries: 'apps/web/src/lib/strapi/queries.ts',
  fallback: 'apps/web/src/features/blog/localBlogFallback.ts',
}

function read(path) {
  return readFileSync(path, 'utf8')
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message)
  }
}

function assertIncludes(source, needle, file) {
  assert(source.includes(needle), `${file} must include ${needle}`)
}

const route = read(files.route)
const articlePage = read(files.articlePage)
const articleHeader = read(files.articleHeader)
const additionalLinks = read(files.additionalLinks)
const relatedArticles = read(files.relatedArticles)
const queries = read(files.queries)
const fallback = read(files.fallback)

assertIncludes(route, 'export async function generateStaticParams()', files.route)
assertIncludes(route, 'getArticleSlugs', files.route)
assertIncludes(route, "type: 'article'", files.route)
assertIncludes(route, 'publishedTime', files.route)
assertIncludes(route, 'authors:', files.route)
assertIncludes(route, 'notFound()', files.route)
assertIncludes(route, "process.env.AVENIR_ENABLE_BLOG_FALLBACK === 'true'", files.route)
assertIncludes(route, 'getLocalBlogDetailFallbackBySlug(slug)', files.route)
assertIncludes(route, 'return article ?? null', files.route)

assertIncludes(queries, 'export async function getArticleSlugs', files.queries)
assertIncludes(queries, "status: 'published'", files.queries)
assertIncludes(queries, "fields: ['slug']", files.queries)

assertIncludes(articlePage, 'extractTableOfContents(article.content)', files.articlePage)
assertIncludes(articlePage, '<TableOfContents items={tocItems} />', files.articlePage)
assertIncludes(articlePage, '<RichTextRenderer content={article.content} />', files.articlePage)
assertIncludes(articlePage, '<AdditionalLinks links={article.additionalLinks} />', files.articlePage)
assertIncludes(articlePage, '<RelatedArticles articles={article.relatedArticles} />', files.articlePage)

assertIncludes(articleHeader, 'FALLBACK_BLOG_COVER', files.articleHeader)
assertIncludes(articleHeader, '<time dateTime=', files.articleHeader)
assertIncludes(articleHeader, "article.author?.name || 'Avenir Team'", files.articleHeader)

assertIncludes(additionalLinks, 'if (links.length === 0)', files.additionalLinks)
assertIncludes(additionalLinks, 'Полезные материалы', files.additionalLinks)
assertIncludes(additionalLinks, 'rel="noopener noreferrer"', files.additionalLinks)
assertIncludes(additionalLinks, '<Link href={link.url}>', files.additionalLinks)

assertIncludes(relatedArticles, 'if (articles.length === 0)', files.relatedArticles)
assertIncludes(relatedArticles, 'Связанные статьи', files.relatedArticles)
assertIncludes(relatedArticles, '<BlogCard key={article.slug} article={article} />', files.relatedArticles)

assertIncludes(fallback, 'localBlogDetailFallback', files.fallback)
assertIncludes(fallback, 'additionalLinks:', files.fallback)
assertIncludes(fallback, 'relatedArticles:', files.fallback)
assertIncludes(fallback, 'getLocalBlogDetailFallbackBySlug', files.fallback)

console.log('blog article page assertions passed')
