import type { CasesPageCase, CaseFilterTag } from './caseTypes'

export const ALL_CASES_TAG: CaseFilterTag = {
  title: 'Все',
  slug: 'all',
}

function normalize(value: string): string {
  return value.trim().toLowerCase()
}

function byTitle(a: CaseFilterTag, b: CaseFilterTag): number {
  return a.title.localeCompare(b.title, 'ru', { sensitivity: 'base' })
}

export function getCaseFilterTags(cases: CasesPageCase[]): CaseFilterTag[] {
  const tagsBySlug = new Map<string, CaseFilterTag>()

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
    ALL_CASES_TAG,
    ...Array.from(tagsBySlug.values()).sort(byTitle),
  ]
}

export function filterCases(
  cases: CasesPageCase[],
  query: string,
  activeTagSlug: string,
): CasesPageCase[] {
  const q = normalize(query)

  return cases.filter((item) => {
    const matchesTag = activeTagSlug === ALL_CASES_TAG.slug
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
