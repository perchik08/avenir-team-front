import type { ReactNode } from 'react'

import { Block13 } from '@/features/home/sections'

type LegacyFooterPageProps = {
  children: ReactNode
  className?: string
}

export function LegacyFooterPage({ children, className }: LegacyFooterPageProps) {
  const pageClassName = className ? `legacy-footer-page ${className}` : 'legacy-footer-page'

  return (
    <div className={pageClassName}>
      {children}
      <Block13 />
    </div>
  )
}
