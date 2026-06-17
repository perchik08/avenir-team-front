import type * as React from 'react'

type HeadingProps = {
  id?: string
  level?: 1 | 2 | 3 | 4 | 5 | 6
  children: React.ReactNode
}

export function Heading({ id, level = 2, children }: HeadingProps) {
  const safeLevel = Math.min(Math.max(level, 1), 6) as 1 | 2 | 3 | 4 | 5 | 6
  const Tag = `h${safeLevel}` as const

  return (
    <Tag id={id} className={`rich-text__heading rich-text__heading--h${safeLevel}`}>
      {children}
    </Tag>
  )
}
