#!/usr/bin/env node
// @ts-nocheck
const fs = require('node:fs')
const path = require('node:path')
const { createRequire } = require('node:module')

const rootDir = path.resolve(__dirname, '..')
const legacyDataPath = path.join(__dirname, 'legacy-projects.json')
const cmsDir = path.join(rootDir, 'apps/cms')
const args = new Set(process.argv.slice(2))

const isDryRun = args.has('--dry-run')
const shouldPublish = !args.has('--draft')
const mediaMapArg = process.argv.find((arg) => arg.startsWith('--media-map='))
const mediaMapPath = mediaMapArg ? path.resolve(rootDir, mediaMapArg.split('=')[1]) : null

function readJson(filePath, fallback = null) {
  if (!filePath || !fs.existsSync(filePath)) {
    return fallback
  }

  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}

const legacyProjects = readJson(legacyDataPath, [])
const mediaMap = readJson(mediaMapPath, {})

function createTextBlock(text) {
  return {
    type: 'paragraph',
    children: [{ type: 'text', text }],
  }
}

function createHeadingBlock(text) {
  return {
    type: 'heading',
    level: 2,
    children: [{ type: 'text', text }],
  }
}

function toRichTextBlocks(project) {
  return [
    createHeadingBlock('Задача'),
    createTextBlock(project.task),
    createHeadingBlock('Цель'),
    createTextBlock(project.goal),
    createHeadingBlock('Результат'),
    createTextBlock(project.result),
  ]
}

function toSharedLinks(project) {
  return project.links
    .filter((link) => link.href && link.href !== '#')
    .map((link) => ({
      label: link.label,
      url: link.href,
      isExternal: /^https?:\/\//.test(link.href),
    }))
}

function validateSource(projects) {
  const slugs = new Set()
  const ids = new Set()

  if (projects.length !== 21) {
    throw new Error(`Expected 21 legacy projects, got ${projects.length}`)
  }

  for (const project of projects) {
    if (!project.id || !project.title || !project.slug || !project.description) {
      throw new Error(`Project is missing required migration fields: ${JSON.stringify(project)}`)
    }

    if (!/^[a-z0-9-]+$/.test(project.slug)) {
      throw new Error(`Project ${project.id} has non-ASCII or unsafe slug: ${project.slug}`)
    }

    if (ids.has(project.id)) {
      throw new Error(`Duplicate legacy project id: ${project.id}`)
    }

    if (slugs.has(project.slug)) {
      throw new Error(`Duplicate legacy project slug: ${project.slug}`)
    }

    ids.add(project.id)
    slugs.add(project.slug)
  }
}

function buildCasePayload(project, tagDocumentIds) {
  const mappedImage = mediaMap[String(project.id)]
  const payload = {
    title: project.title,
    slug: project.slug,
    description: project.description,
    content: toRichTextBlocks(project),
    clientName: project.clientName,
    industry: project.industry,
    projectType: project.projectType,
    date: project.date,
    links: toSharedLinks(project),
    tags: {
      connect: tagDocumentIds.map((documentId) => ({ documentId })),
    },
    seo: {
      metaTitle: `${project.title} - кейс Avenir Team`,
      metaDescription: project.description.slice(0, 160),
    },
    isFeatured: project.id <= 6,
    legacyProjectId: project.id,
  }

  if (mappedImage && mappedImage.coverImageId) {
    payload.coverImage = mappedImage.coverImageId
  }

  return payload
}

async function findOneBySlug(app, uid, slug) {
  const records = await app.documents(uid).findMany({
    filters: { slug: { $eq: slug } },
    fields: ['documentId', 'slug'],
    limit: 1,
  })

  return records[0]
}

async function findCase(app, project) {
  const records = await app.documents('api::case.case').findMany({
    filters: {
      $or: [
        { legacyProjectId: { $eq: project.id } },
        { slug: { $eq: project.slug } },
      ],
    },
    fields: ['documentId', 'slug', 'legacyProjectId'],
    limit: 1,
  })

  return records[0]
}

async function ensureTag(app, slug) {
  const existingTag = await findOneBySlug(app, 'api::tag.tag', slug)

  if (existingTag) {
    return existingTag.documentId
  }

  const title = slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')

  const createdTag = await app.documents('api::tag.tag').create({
    data: {
      title,
      slug,
      scope: 'case',
    },
    fields: ['documentId'],
  })

  return createdTag.documentId
}

async function migrate() {
  validateSource(legacyProjects)

  if (isDryRun) {
    const payloads = legacyProjects.map((project) => buildCasePayload(project, project.tags))
    const placeholderLinks = payloads.flatMap((payload) => payload.links).filter((link) => link.url === '#')

    if (placeholderLinks.length > 0) {
      throw new Error('Generated migration payload still contains # links')
    }

    console.log(`Dry run OK: ${payloads.length} cases, ${new Set(legacyProjects.map((project) => project.slug)).size} unique slugs`)
    console.log(`Publish mode: ${shouldPublish ? 'published' : 'draft'}`)
    return
  }

  const cmsRequire = createRequire(path.join(cmsDir, 'package.json'))
  const { createStrapi } = cmsRequire('@strapi/strapi')
  const app = await createStrapi({
    appDir: cmsDir,
    distDir: path.join(cmsDir, 'dist'),
  }).load()

  try {
    for (const project of legacyProjects) {
      const tagDocumentIds = []

      for (const tagSlug of project.tags) {
        tagDocumentIds.push(await ensureTag(app, tagSlug))
      }

      const existingCase = await findCase(app, project)
      const data = buildCasePayload(project, tagDocumentIds)

      if (existingCase) {
        await app.documents('api::case.case').update({
          documentId: existingCase.documentId,
          data,
        })

        if (shouldPublish) {
          await app.documents('api::case.case').publish({
            documentId: existingCase.documentId,
          })
        }

        console.log(`Updated case ${project.id}: ${project.slug}`)
        continue
      }

      const createdCase = await app.documents('api::case.case').create({
        status: shouldPublish ? 'published' : 'draft',
        data,
      })

      console.log(`Created case ${project.id}: ${project.slug} (${createdCase.documentId})`)
    }
  } finally {
    await app.destroy()
  }
}

migrate().catch((error) => {
  console.error(error)
  process.exit(1)
})
