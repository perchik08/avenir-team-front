'use client'

import { useMemo, useState } from 'react'
import clsx from 'clsx'

import { CaseGrid } from './CaseGrid'
import { ALL_CASES_TAG, filterCases } from './caseFilter'

import type { CaseFilterTag, CasesPageCase } from './caseTypes'

type CasesFiltersProps = {
  cases: CasesPageCase[]
  tags: CaseFilterTag[]
}

export function CasesFilters({ cases, tags }: CasesFiltersProps) {
  const [query, setQuery] = useState('')
  const [activeTagSlug, setActiveTagSlug] = useState(ALL_CASES_TAG.slug)
  const filteredCases = useMemo(
    () => filterCases(cases, query, activeTagSlug),
    [cases, query, activeTagSlug],
  )
  const hasPublishedCases = cases.length > 0
  const emptyMessage = hasPublishedCases
    ? 'По вашему запросу кейсы не найдены'
    : 'Кейсы скоро появятся'

  return (
    <section className="cases-page__browser" aria-label="Фильтр кейсов">
      <div className="cases-page__controls">
        <label className="cases-page__search-label" htmlFor="case-search">
          <span className="cases-page__search-text">Поиск</span>
          <input
            className="cases-page__search"
            id="case-search"
            type="search"
            value={query}
            placeholder="Найти по отрасли, клиенту или технологии"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <div className="cases-page__tags" aria-label="Теги">
          {tags.map((tag) => (
            <button
              className={clsx(
                'cases-page__tag',
                tag.slug === activeTagSlug && 'cases-page__tag_active',
              )}
              key={tag.slug}
              type="button"
              aria-pressed={tag.slug === activeTagSlug}
              onClick={() => setActiveTagSlug(tag.slug)}
            >
              {tag.title}
            </button>
          ))}
        </div>
      </div>

      {filteredCases.length > 0 ? (
        <CaseGrid cases={filteredCases} />
      ) : (
        <p className="cases-page__empty" role="status">{emptyMessage}</p>
      )}
    </section>
  )
}
