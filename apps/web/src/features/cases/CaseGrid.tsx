import { CaseCard } from './CaseCard'

import type { CasesPageCase } from './caseTypes'

type CaseGridProps = {
  cases: CasesPageCase[]
}

export function CaseGrid({ cases }: CaseGridProps) {
  return (
    <div className="case-grid" data-testid="case-grid">
      {cases.map((item, index) => (
        <CaseCard item={item} key={item.slug} priority={index === 0} />
      ))}
    </div>
  )
}
