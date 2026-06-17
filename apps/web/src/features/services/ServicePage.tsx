import Link from 'next/link'
import { Block11 } from '@/features/home/sections'

export type ServicePageContent = {
  ariaLabel: string
  title: string
  lead: string
  sectionTitle: string
  body: string
  items: string[]
}

export function ServicePage({ content }: { content: ServicePageContent }) {
  return (
    <main className="page-service" aria-label={content.ariaLabel}>
      <section className="page-service__hero">
        <div className="page-service__hero-inner">
          <Link href="/" className="page-service__btn page-service__btn_secondary page-service__btn_top">
            На главную
          </Link>
          <h1 className="page-service__title">{content.title}</h1>
          <p className="page-service__lead">{content.lead}</p>
        </div>
      </section>
      <section className="page-service__content">
        <div className="page-service__inner">
          <h2 className="page-service__section-title">{content.sectionTitle}</h2>
          <p className="page-service__content-text">{content.body}</p>
          <ul className="page-service__list">
            {content.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>
      <Block11 />
    </main>
  )
}
