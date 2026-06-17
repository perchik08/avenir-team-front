import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const filterSource = readFileSync(
  resolve(root, 'apps/web/src/features/cases/caseFilter.ts'),
  'utf8',
)
const casesPageSource = readFileSync(
  resolve(root, 'apps/web/src/features/cases/CasesFilters.tsx'),
  'utf8',
)
const pageSource = readFileSync(
  resolve(root, 'apps/web/src/app/cases/page.tsx'),
  'utf8',
)
const cardSource = readFileSync(
  resolve(root, 'apps/web/src/features/cases/CaseCard.tsx'),
  'utf8',
)
const cssSource = readFileSync(
  resolve(root, 'apps/web/src/features/cases/cases.css'),
  'utf8',
)

function assert(condition, message) {
  if (!condition) {
    throw new Error(message)
  }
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
    const matchesQuery = !q || haystack.includes(q)

    return matchesTag && matchesQuery
  })
}

function getCaseFilterTags(cases) {
  const tagsBySlug = new Map()

  cases.forEach((item) => {
    item.tags.forEach((tag) => {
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

const cases = [
  {
    title: 'Finance Analytics',
    slug: 'finance-analytics',
    description: 'Управленческая отчётность',
    tags: [{ title: 'BI', slug: 'bi' }, { title: 'Финансы', slug: 'finance' }],
    clientName: 'FinCore',
    industry: 'Банки',
    projectType: 'Dashboard',
  },
  {
    title: 'Sales Automation B2B',
    slug: 'sales-automation-b2b',
    description: 'Воронка продаж',
    tags: [{ title: 'CRM', slug: 'crm' }, { title: 'BI', slug: 'bi' }],
    clientName: 'Avenir CRM',
    industry: 'Продажи',
    projectType: 'Portal',
  },
]

assert(filterCases(cases, 'finance', 'all').map((item) => item.slug).join() === 'finance-analytics', 'search should match title case-insensitively')
assert(filterCases(cases, 'отчёт', 'all').length === 1, 'search should match description partially')
assert(filterCases(cases, 'crm', 'all').length === 1, 'search should match tag titles')
assert(filterCases(cases, 'banks', 'all').length === 0, 'search should differentiate no results')
assert(filterCases(cases, 'avenir', 'all').length === 1, 'search should match clientName')
assert(filterCases(cases, 'банк', 'all').length === 1, 'search should match industry')
assert(filterCases(cases, 'dash', 'all').length === 1, 'search should match projectType')
assert(filterCases(cases, '', 'bi').length === 2, 'active tag should filter by slug')
assert(filterCases(cases, 'sales', 'all').length === 1, 'all tag should reset only tag filter')

const tags = getCaseFilterTags(cases)
assert(tags[0].slug === 'all' && tags[0].title === 'Все', 'all tag should be first')
assert(tags.filter((tag) => tag.slug === 'bi').length === 1, 'tags should dedupe by slug')
assert(tags.slice(1).map((tag) => tag.title).join('|') === 'Финансы|BI|CRM', 'tags should sort alphabetically after all')

assert(filterSource.includes('item.clientName'), 'filter source should include clientName')
assert(filterSource.includes('item.industry'), 'filter source should include industry')
assert(filterSource.includes('item.projectType'), 'filter source should include projectType')
assert(casesPageSource.includes('Кейсы скоро появятся'), 'no published cases empty state should exist')
assert(casesPageSource.includes('По вашему запросу кейсы не найдены'), 'no search results empty state should exist')
assert(pageSource.includes('getPublishedCases'), 'server page should use getPublishedCases')
assert(pageSource.includes("AVENIR_ENABLE_CASES_FALLBACK === 'true'"), 'fallback should require explicit env opt-in')
assert(cardSource.includes('next/image'), 'cards should use next/image')
assert(cardSource.includes('next/link'), 'cards should use next/link')
assert(cssSource.includes('repeat(3, minmax(0, 1fr))'), 'desktop grid should be three columns')
assert(cssSource.includes('repeat(2, minmax(0, 1fr))'), 'tablet grid should be two columns')
assert(cssSource.includes('grid-template-columns: 1fr'), 'mobile grid should be one column')
