import type { CaseDetail } from '@/types/case'

type CaseMetaProps = {
  item: Pick<CaseDetail, 'clientName' | 'industry' | 'projectType' | 'duration' | 'date'>
}

function formatDate(date?: string) {
  if (!date) {
    return undefined
  }

  return new Intl.DateTimeFormat('ru-RU', {
    month: 'long',
    year: 'numeric',
  }).format(new Date(date))
}

export function CaseMeta({ item }: CaseMetaProps) {
  const rows = [
    { label: 'Клиент', value: item.clientName },
    { label: 'Индустрия', value: item.industry },
    { label: 'Тип проекта', value: item.projectType },
    { label: 'Срок', value: item.duration },
    { label: 'Дата', value: formatDate(item.date) },
  ].filter((row): row is { label: string; value: string } => Boolean(row.value))

  if (!rows.length) {
    return null
  }

  return (
    <dl className="case-detail__meta">
      {rows.map((row) => (
        <div key={row.label} className="case-detail__meta-row">
          <dt>{row.label}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}
