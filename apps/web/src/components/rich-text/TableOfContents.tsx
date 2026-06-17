'use client'

import { useState } from 'react'

import type { TocItem } from './richTextTypes'

type TableOfContentsProps = {
  items: TocItem[]
  title?: string
}

export function TableOfContents({ items, title = 'Содержание' }: TableOfContentsProps) {
  const [isOpen, setIsOpen] = useState(false)

  if (items.length === 0) {
    return null
  }

  return (
    <nav className="rich-text-toc" aria-label={title}>
      <button
        className="rich-text-toc__toggle"
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((value) => !value)}
      >
        {title}
      </button>
      <div className={`rich-text-toc__panel${isOpen ? ' rich-text-toc__panel--open' : ''}`}>
        <strong className="rich-text-toc__title">{title}</strong>
        <ol>
          {items.map((item) => (
            <li key={item.id} className={`rich-text-toc__item rich-text-toc__item--level-${item.level}`}>
              <a href={`#${item.id}`}>{item.title}</a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}
