import type { CaseCard } from '@/types/case'
import type { Tag } from '@/types/tag'

export type CasesPageCase = CaseCard

export type CaseFilterTag = Pick<Tag, 'title' | 'slug'>

export type CaseFilterState = {
  query: string
  activeTagSlug: string
}
