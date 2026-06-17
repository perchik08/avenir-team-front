import Image from 'next/image'
import Link from 'next/link'

import { LegacyFooterPage } from '@/components/layout/LegacyFooterPage'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { RichTextRenderer } from '@/components/rich-text/RichTextRenderer'
import { JsonLd } from '@/components/seo/JsonLd'
import { Button } from '@/components/ui/Button'
import { FALLBACK_CASE_COVER, IMAGE_SIZES } from '@/lib/media'
import { absoluteUrl, buildBreadcrumbList } from '@/lib/seo'
import type { CaseDetail, CaseImage } from '@/types/case'

import { CaseMeta } from './CaseMeta'

type CaseDetailPageProps = {
  item: CaseDetail
}

function getImageSrc(image: CaseImage) {
  return image.url || FALLBACK_CASE_COVER
}

function getImageAlt(image: CaseImage, fallback: string) {
  return image.alt || fallback
}

export function CaseDetailPage({ item }: CaseDetailPageProps) {
  const coverSrc = getImageSrc(item.coverImage)
  const hasGallery = item.gallery.length > 0
  const hasLinks = item.links.length > 0
  const caseUrl = absoluteUrl(`/cases/${item.slug}`)
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: item.title,
      headline: item.title,
      description: item.description,
      datePublished: item.date,
      dateModified: item.updatedAt ?? item.date,
      image: [absoluteUrl(item.seo?.ogImageUrl ?? coverSrc)],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': caseUrl,
      },
      about: item.tags.map((tag) => tag.title),
      creator: {
        '@type': 'Organization',
        name: 'Avenir Team',
      },
    },
    buildBreadcrumbList([
      { name: 'Главная', item: '/' },
      { name: 'Кейсы', item: '/cases' },
      { name: item.title, item: `/cases/${item.slug}` },
    ]),
  ]

  return (
    <LegacyFooterPage className="case-detail-with-legacy-footer">
      <main className="case-detail">
        <JsonLd data={jsonLd} />
        <section className="case-detail__hero">
          <Breadcrumbs
            items={[
              { label: 'Главная', href: '/' },
              { label: 'Кейсы', href: '/cases' },
              { label: item.title },
            ]}
          />

          <div className="case-detail__hero-grid">
            <div className="case-detail__intro">
              <p className="case-detail__eyebrow">Кейс</p>
              <h1 className="case-detail__title">{item.title}</h1>
              <p className="case-detail__description">{item.description}</p>

              {item.tags.length > 0 && (
                <ul className="case-detail__tags" aria-label="Теги кейса">
                  {item.tags.map((tag) => (
                    <li key={tag.slug} className="case-detail__tag">
                      {tag.title}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <CaseMeta item={item} />
          </div>

          <div className="case-detail__cover">
            <Image
              src={coverSrc}
              alt={getImageAlt(item.coverImage, item.title)}
              width={item.coverImage.width ?? IMAGE_SIZES.caseDetailCover.width}
              height={item.coverImage.height ?? IMAGE_SIZES.caseDetailCover.height}
              className="case-detail__cover-img"
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
            />
          </div>
        </section>

        <div className="case-detail__body">
          <article className="case-detail__content" aria-label="Описание кейса">
            <RichTextRenderer content={item.content} />
          </article>

          {hasGallery && (
            <section className="case-detail__section" aria-labelledby="case-gallery-title">
              <h2 id="case-gallery-title" className="case-detail__section-title">Галерея</h2>
              <div className="case-detail__gallery">
                {item.gallery.map((image, index) => (
                  <figure key={`${image.url ?? 'fallback'}-${index}`} className="case-detail__gallery-item">
                    <Image
                      src={getImageSrc(image)}
                      alt={getImageAlt(image, `${item.title}: изображение ${index + 1}`)}
                      width={image.width ?? IMAGE_SIZES.caseCard.width}
                      height={image.height ?? IMAGE_SIZES.caseCard.height}
                      className="case-detail__gallery-img"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </figure>
                ))}
              </div>
            </section>
          )}

          {hasLinks && (
            <section className="case-detail__section" aria-labelledby="case-links-title">
              <h2 id="case-links-title" className="case-detail__section-title">Материалы</h2>
              <ul className="case-detail__links">
                {item.links.map((link) => (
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
          )}

          <div className="case-detail__footer">
            <Button href="/cases" variant="ghost">Вернуться к кейсам</Button>
          </div>
        </div>
      </main>
    </LegacyFooterPage>
  )
}
