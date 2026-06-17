import type { Metadata } from 'next'
import Link from 'next/link'
import { RequestForm } from '@/features/shared/RequestForm'
import { ROADMAP, STATS, VALUES } from '@/features/about/about.static'

export const metadata: Metadata = {
  title: 'О компании',
  description: 'О компании Avenir Team: путь, миссия, ценности и направления разработки.',
  alternates: {
    canonical: '/about',
  },
}

export default function AboutPage() {
  return (
    <main className="page-about" aria-label="О компании">
      <section className="page-about__hero">
        <div className="page-about__hero-inner">
          <h1 className="page-about__title">О компании</h1>
          <p className="page-about__lead">
            Avenir — команда разработчиков, дизайнеров и аналитиков, создающих цифровые продукты нового стандарта качества.
            Мы понимаем потребности клиентов и создаём индивидуальные решения с интеграцией в вашу инфраструктуру.
          </p>
          <Link href="/" className="page-about__btn page-about__btn_secondary">На главную</Link>
        </div>
      </section>

      <section className="page-about__roadmap" aria-label="История компании">
        <div className="page-about__inner">
          <h2 className="page-about__section-title">Наш путь</h2>
          <div className="page-about__timeline-wrap">
            <div className="page-about__timeline-line" aria-hidden />
            <ol className="page-about__timeline">
              {ROADMAP.map((item) => (
                <li key={item.year} className="page-about__timeline-item">
                  <div className="page-about__timeline-dot" aria-hidden />
                  <div className="page-about__timeline-card">
                    <span className="page-about__timeline-year">{item.year}</span>
                    <h3 className="page-about__timeline-title">{item.title}</h3>
                    <p className="page-about__timeline-desc">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="page-about__mission">
        <div className="page-about__inner">
          <h2 className="page-about__section-title">Миссия</h2>
          <p className="page-about__mission-text">
            Avenir заботится обо всём: от идеи до запуска и поддержки. Мы строим работу по прозрачным Agile-процессам,
            обеспечиваем быструю обратную связь и предсказуемые сроки.
          </p>
        </div>
      </section>

      <section className="page-about__stats">
        <div className="page-about__inner">
          <ul className="page-about__stats-list">
            {STATS.map(({ value, label }) => (
              <li key={label} className="page-about__stats-item">
                <span className="page-about__stats-value">{value}</span>
                <span className="page-about__stats-label">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-about__values">
        <div className="page-about__inner">
          <h2 className="page-about__section-title">Ценности</h2>
          <ul className="page-about__values-list">
            {VALUES.map((value) => (
              <li key={value.id} className="page-about__values-item">
                <h3 className="page-about__values-title">{value.title}</h3>
                <p className="page-about__values-text">{value.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-about__services">
        <div className="page-about__inner">
          <h2 className="page-about__section-title">Чем занимаемся</h2>
          <ul className="page-about__services-list">
            <li>Разработка ПО на заказ</li>
            <li>Веб и мобильная разработка</li>
            <li>UI/UX дизайн</li>
            <li>Тестирование и QA</li>
            <li>Поддержка продукта и миграция в облако</li>
            <li>VK Mini Apps и коммерческая разработка</li>
          </ul>
        </div>
      </section>

      <section className="page-about__cta" id="request">
        <div className="page-about__inner">
          <p className="page-about__cta-text">Готовы обсудить проект?</p>
          <div className="page-about__cta-form">
            <RequestForm formIdPrefix="about" sourceLabel="О компании" />
          </div>
        </div>
      </section>
    </main>
  )
}
