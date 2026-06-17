import Image from 'next/image'
import Link from 'next/link'

import { FALLBACK_CASE_COVER, IMAGE_SIZES } from '@/lib/media'

import type { CasesPageCase } from './caseTypes'

type CaseCardProps = {
  item: CasesPageCase
  priority?: boolean
}

export function CaseCard({ item, priority = false }: CaseCardProps) {
  const imageUrl = item.coverImage.url || FALLBACK_CASE_COVER
  const imageAlt = item.coverImage.alt || item.title

  return (
    <article className="case-card">
      <Link className="case-card__link" href={`/cases/${item.slug}`} aria-label={`Открыть кейс ${item.title}`}>
        <span className="case-card__image-wrap">
          <Image
            className="case-card__image"
            src={imageUrl}
            alt={imageAlt}
            width={item.coverImage.width || IMAGE_SIZES.caseCard.width}
            height={item.coverImage.height || IMAGE_SIZES.caseCard.height}
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </span>
        <span className="case-card__body">
          <span className="case-card__tags" aria-label="Теги кейса">
            {item.tags.map((tag) => (
              <span className="case-card__tag" key={tag.slug}>{tag.title}</span>
            ))}
          </span>
          <span className="case-card__title">{item.title}</span>
          <span className="case-card__description">{item.description}</span>
          <span className="case-card__meta">
            {[item.clientName, item.industry, item.projectType].filter(Boolean).join(' · ')}
          </span>
        </span>
      </Link>
    </article>
  )
}
