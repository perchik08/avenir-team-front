import Link from 'next/link'

import { LegacyFooterPage } from '@/components/layout/LegacyFooterPage'

import { CasesFilters } from './CasesFilters'
import { getCaseFilterTags } from './caseFilter'

import type { CasesPageCase } from './caseTypes'

type CasesPageProps = {
  cases: CasesPageCase[]
}

export function CasesPage({ cases }: CasesPageProps) {
  const tags = getCaseFilterTags(cases)

  return (
    <LegacyFooterPage className="cases-page-with-legacy-footer">
      <main className="cases-page">
        <section className="cases-page__hero">
          <nav className="cases-page__breadcrumbs" aria-label="Хлебные крошки">
            <Link href="/">Главная</Link>
            <span aria-hidden="true">→</span>
            <span>Кейсы</span>
          </nav>
          <div className="cases-page__intro">
            <p className="cases-page__eyebrow">Портфолио</p>
            <h1 className="cases-page__title">Кейсы</h1>
            <p className="cases-page__description">
              Реализованные проекты Avenir Team: автоматизация, клиентские порталы,
              аналитика и цифровые продукты для бизнеса.
            </p>
          </div>
        </section>
        <CasesFilters cases={cases} tags={tags} />
      </main>
    </LegacyFooterPage>
  )
}
