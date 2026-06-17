import { readFileSync } from 'node:fs'

const files = {
  tagSchema: 'apps/cms/src/api/tag/content-types/tag/schema.json',
  articleSchema: 'apps/cms/src/api/article/content-types/article/schema.json',
  caseSchema: 'apps/cms/src/api/case/content-types/case/schema.json',
  articlePage: 'apps/web/src/features/blog/ArticlePage.tsx',
  relatedArticles: 'apps/web/src/features/blog/RelatedArticles.tsx',
  articleQueries: 'apps/web/src/lib/strapi/queries.ts',
  articleNormalize: 'apps/web/src/lib/strapi/normalize.ts',
  caseFilter: 'apps/web/src/features/cases/caseFilter.ts',
  cmsReadme: 'apps/cms/README.md',
  editorGuide: 'docs/editor-guide/README.md',
}

function read(path) {
  return readFileSync(path, 'utf8')
}

function readJson(path) {
  return JSON.parse(read(path))
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message)
  }
}

function assertIncludes(source, needle, file) {
  assert(source.includes(needle), `${file} must include ${needle}`)
}

const tagSchema = readJson(files.tagSchema)
const articleSchema = readJson(files.articleSchema)
const caseSchema = readJson(files.caseSchema)
const articlePage = read(files.articlePage)
const relatedArticles = read(files.relatedArticles)
const articleQueries = read(files.articleQueries)
const articleNormalize = read(files.articleNormalize)
const caseFilter = read(files.caseFilter)
const cmsReadme = read(files.cmsReadme)
const editorGuide = read(files.editorGuide)

const tagScope = tagSchema.attributes.scope
assert(tagScope.type === 'enumeration', 'Tag.scope must be an enumeration')
assert(
  ['blog', 'case', 'shared'].every((scope) => tagScope.enum.includes(scope)),
  'Tag.scope must include blog, case, and shared',
)

const articleRelated = articleSchema.attributes.relatedArticles
assert(articleRelated.type === 'relation', 'Article.relatedArticles must be a relation')
assert(articleRelated.relation === 'manyToMany', 'Article.relatedArticles must be manual manyToMany')
assert(articleRelated.target === 'api::article.article', 'Article.relatedArticles must target Article')

const articleTags = articleSchema.attributes.tags
assert(articleTags.type === 'relation', 'Article.tags must be a relation')
assert(articleTags.target === 'api::tag.tag', 'Article.tags must target Tag')

const caseTags = caseSchema.attributes.tags
assert(caseTags.type === 'relation', 'Case.tags must be a relation')
assert(caseTags.target === 'api::tag.tag', 'Case.tags must target Tag')

assertIncludes(articlePage, '<RelatedArticles articles={article.relatedArticles} />', files.articlePage)
assertIncludes(relatedArticles, 'if (articles.length === 0)', files.relatedArticles)
assertIncludes(relatedArticles, 'return null', files.relatedArticles)
assertIncludes(articleQueries, 'relatedArticles:', files.articleQueries)
assertIncludes(articleQueries, "status: 'published'", files.articleQueries)
assertIncludes(articleNormalize, 'relatedArticles: (article.relatedArticles ?? [])', files.articleNormalize)
assertIncludes(articleNormalize, '.filter((item) => item.publishedAt !== null)', files.articleNormalize)
assertIncludes(articleNormalize, '.filter((item) => Boolean(item.title && item.slug))', files.articleNormalize)

assertIncludes(caseFilter, 'item.tags.some((tag) => tag.slug === activeTagSlug)', files.caseFilter)
assertIncludes(caseFilter, '...item.tags.map((tag) => tag.title)', files.caseFilter)

for (const expected of [
  'Every published Article must have at least one tag.',
  'Every published Case must have at least one tag.',
  '`relatedArticles` is a manual relation',
  'Do not change `slug` after publication unless a redirect task',
  '`author`',
  '`publishedAt`',
  '`date`',
  '`legacyProjectId`',
]) {
  assertIncludes(editorGuide, expected, files.editorGuide)
}

for (const expected of [
  'minimum one tag',
  'related articles are optional for MVP',
  'Article list view',
  'Case list view',
  'slug after publication',
]) {
  assertIncludes(cmsReadme, expected, files.cmsReadme)
}

console.log('related content taxonomy assertions passed')
