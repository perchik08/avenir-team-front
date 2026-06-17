import type * as React from 'react'

type InfoBoxProps = {
  title?: string
  variant?: 'info' | 'success' | 'warning'
  children: React.ReactNode
}

export function InfoBox({ title, variant = 'info', children }: InfoBoxProps) {
  return (
    <aside className={`rich-text__info rich-text__info--${variant}`}>
      {title ? <strong>{title}</strong> : null}
      <div>{children}</div>
    </aside>
  )
}
