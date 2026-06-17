import type { Metadata } from 'next'
import { CasesPage } from '@/features/cases/CasesPage'
import { localCaseFallback } from '@/features/cases/localCaseFallback'
import { getPublishedCases } from '@/lib/strapi/queries'

export const metadata: Metadata = {
  title: 'Кейсы компании',
  description: 'Реализованные проекты, внедрения и примеры решений для клиентов.',
  alternates: {
    canonical: '/cases',
  },
}

export const dynamic = 'force-dynamic'

export default async function Page() {
  const fallback = process.env.AVENIR_ENABLE_CASES_FALLBACK === 'true'
    ? localCaseFallback
    : undefined
  const cases = await getPublishedCases(fallback ? { fallback } : undefined)

  return <CasesPage cases={cases} />
}
