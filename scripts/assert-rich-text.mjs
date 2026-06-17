import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9а-яё\s-]/gi, '')
    .replace(/\s+/g, '-')
}

function getNodeText(node) {
  return (node.children ?? [])
    .map((child) => {
      if ('text' in child) return child.text
      return getNodeText(child)
    })
    .join('')
}

function extractTableOfContents(content) {
  const counts = new Map()

  return content.flatMap((node) => {
    if (node.type !== 'heading' || (node.level !== 2 && node.level !== 3)) return []

    const title = getNodeText(node).trim()
    if (!title) return []

    const baseId = slugifyHeading(title) || 'section'
    const count = counts.get(baseId) ?? 0
    counts.set(baseId, count + 1)

    return [{ id: count === 0 ? baseId : `${baseId}-${count + 1}`, title, level: node.level }]
  })
}

const sample = [
  { type: 'heading', level: 2, children: [{ text: 'Этап 1: Discovery!' }] },
  { type: 'paragraph', children: [{ text: 'Intro' }] },
  { type: 'heading', level: 3, children: [{ text: 'Result / ROI' }] },
  { type: 'heading', level: 2, children: [{ text: 'Этап 1: Discovery!' }] },
  { type: 'heading', level: 4, children: [{ text: 'Ignored' }] },
]

assert.equal(slugifyHeading('  Привет, Avenir 2026!  '), 'привет-avenir-2026')
assert.deepEqual(extractTableOfContents(sample), [
  { id: 'этап-1-discovery', title: 'Этап 1: Discovery!', level: 2 },
  { id: 'result-roi', title: 'Result / ROI', level: 3 },
  { id: 'этап-1-discovery-2', title: 'Этап 1: Discovery!', level: 2 },
])

const renderer = readFileSync('apps/web/src/components/rich-text/RichTextRenderer.tsx', 'utf8')
const cta = readFileSync('apps/web/src/components/rich-text/blocks/CtaBlock.tsx', 'utf8')
const richTextFiles = renderer + cta

assert(!richTextFiles.includes('dangerouslySetInnerHTML'))
assert(renderer.includes("child.url.startsWith('/')"))
assert(renderer.includes('target="_blank"'))
assert(renderer.includes('rel="noopener noreferrer"'))
assert(cta.includes("href.startsWith('/')"))
assert(cta.includes('target="_blank"'))
assert(cta.includes('rel="noopener noreferrer"'))

console.log('rich text assertions passed')
