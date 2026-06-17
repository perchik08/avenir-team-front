import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const legacyProjects = JSON.parse(fs.readFileSync(path.join(__dirname, 'legacy-projects.json'), 'utf8'))
const redirectSource = fs.readFileSync(
  path.join(rootDir, 'apps/web/src/lib/legacyProjectRedirects.ts'),
  'utf8',
)
const nextConfig = fs.readFileSync(path.join(rootDir, 'apps/web/next.config.ts'), 'utf8')
const migrationScript = fs.readFileSync(path.join(__dirname, 'migrate-projects-to-cases.ts'), 'utf8')

const redirectsMatch = redirectSource.match(/LEGACY_PROJECT_REDIRECTS = \{([\s\S]*?)\} as const/)
if (!redirectsMatch) {
  throw new Error('LEGACY_PROJECT_REDIRECTS object was not found')
}

const redirectPairs = [...redirectsMatch[1].matchAll(/'(\d+)': '([a-z0-9-]+)'/g)]
const redirects = new Map(redirectPairs.map(([, id, slug]) => [Number(id), slug]))
const slugPattern = /^[a-z0-9-]+$/

if (legacyProjects.length !== 21) {
  throw new Error(`Expected 21 legacy projects, got ${legacyProjects.length}`)
}

const ids = new Set()
const slugs = new Set()
for (const project of legacyProjects) {
  if (ids.has(project.id)) {
    throw new Error(`Duplicate legacy id: ${project.id}`)
  }

  if (slugs.has(project.slug)) {
    throw new Error(`Duplicate slug: ${project.slug}`)
  }

  if (!slugPattern.test(project.slug)) {
    throw new Error(`Slug must be ASCII lowercase kebab-case: ${project.slug}`)
  }

  if (redirects.get(project.id) !== project.slug) {
    throw new Error(`Redirect mapping mismatch for project ${project.id}: ${project.slug}`)
  }

  ids.add(project.id)
  slugs.add(project.slug)
}

if (redirects.size !== legacyProjects.length) {
  throw new Error(`Expected ${legacyProjects.length} redirect entries, got ${redirects.size}`)
}

if (!nextConfig.includes("source: '/projects'") || !nextConfig.includes("destination: '/cases'")) {
  throw new Error('Missing /projects -> /cases redirect in next.config.ts')
}

if (!nextConfig.includes('LEGACY_PROJECT_REDIRECTS')) {
  throw new Error('next.config.ts must generate redirects from LEGACY_PROJECT_REDIRECTS')
}

if (!nextConfig.includes("source: '/projects/:id(\\\\d+)'")) {
  throw new Error('Missing numeric /projects/:id fallback redirect in next.config.ts')
}

if (!migrationScript.includes("link.href !== '#'")) {
  throw new Error('Migration script must skip # placeholder links')
}

if (!migrationScript.includes('legacyProjectId')) {
  throw new Error('Migration script must populate legacyProjectId')
}

console.log('Legacy project migration assertions passed')
