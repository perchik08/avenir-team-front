import type * as React from 'react'

type ParagraphProps = {
  children: React.ReactNode
}

export function Paragraph({ children }: ParagraphProps) {
  return <p className="rich-text__paragraph">{children}</p>
}
