import type * as React from 'react'

type QuoteProps = {
  children: React.ReactNode
}

export function Quote({ children }: QuoteProps) {
  return <blockquote className="rich-text__quote">{children}</blockquote>
}
