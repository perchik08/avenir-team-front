import Link from 'next/link'

import type { EditorialLink } from '@/types/article'

type AdditionalLinksProps = {
  links: EditorialLink[]
}

export function AdditionalLinks({ links }: AdditionalLinksProps) {
  if (links.length === 0) {
    return null
  }

  return (
    <section className="article-detail__section" aria-labelledby="article-links-title">
      <h2 id="article-links-title" className="article-detail__section-title">Полезные материалы</h2>
      <ul className="article-detail__links">
        {links.map((link) => (
          <li key={`${link.label}-${link.url}`}>
            {link.isExternal ? (
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ) : (
              <Link href={link.url}>{link.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
