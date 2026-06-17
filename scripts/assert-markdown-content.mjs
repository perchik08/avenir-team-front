import { readFileSync } from 'node:fs'

function read(path) {
  return readFileSync(path, 'utf8')
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message)
  }
}

const articleSchema = read('apps/cms/src/api/article/content-types/article/schema.json')
const caseSchema = read('apps/cms/src/api/case/content-types/case/schema.json')
const cmsIndex = read('apps/cms/src/index.ts')
const adminApp = read('apps/cms/src/admin/app.tsx')
const markdownInput = read('apps/cms/src/admin/components/MarkdownContentInput.tsx')
const parser = read('apps/web/src/components/rich-text/markdownToRichText.ts')
const normalize = read('apps/web/src/lib/strapi/normalize.ts')
const queries = read('apps/web/src/lib/strapi/queries.ts')

for (const [name, schema] of [
  ['Article', articleSchema],
  ['Case', caseSchema],
]) {
  assert(schema.includes('"contentMarkdown"'), `${name} schema must expose contentMarkdown`)
  assert(schema.includes('"customField": "global::markdown-content"'), `${name} schema must use markdown custom field`)
}

assert(cmsIndex.includes("name: 'markdown-content'"), 'CMS must register markdown custom field on server')
assert(adminApp.includes('app.customFields.register'), 'Admin must register markdown custom field')
assert(markdownInput.includes('useField<string>(name)'), 'Markdown input must integrate with Strapi form state')
assert(parser.includes('export function markdownToRichText'), 'Web markdown parser must be exported')
assert(normalize.includes('markdownToRichText(contentMarkdown)'), 'Normalizer must prefer Markdown content')
assert(queries.includes("'contentMarkdown'"), 'Strapi detail queries must request contentMarkdown')
assert(!queries.includes("'content',"), 'Strapi detail queries must not request missing legacy content field')

console.log('Markdown content custom field assertions passed')
