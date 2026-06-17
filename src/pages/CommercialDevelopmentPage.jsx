import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Block11 from '../components/Block11/Block11'
import './ServicePage.css'

export default function CommercialDevelopmentPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Header />
      <main className="page-service" aria-label="Коммерческая разработка">
        <section className="page-service__hero">
          <div className="page-service__hero-inner">
            <Link to="/" className="page-service__btn page-service__btn_secondary page-service__btn_top">
              На главную
            </Link>
            <h1 className="page-service__title">Коммерческая разработка</h1>
            <p className="page-service__lead">
              Разрабатываем корпоративное ПО и бизнес-решения под ключ: от аналитики и
              проектирования до внедрения и поддержки. Интегрируем решения в вашу
              инфраструктуру и обеспечиваем прозрачные процессы и предсказуемые сроки.
            </p>
          </div>
        </section>

        <section className="page-service__content">
          <div className="page-service__inner">
            <h2 className="page-service__section-title">Что входит в услугу</h2>
            <p className="page-service__content-text">
              Коммерческая разработка — это создание программного обеспечения для бизнеса:
              внутренние системы, CRM, автоматизация процессов, интеграции с внешними сервисами
              и облачными платформами.
            </p>
            <ul className="page-service__list">
              <li>Разработка ПО на заказ под ваши процессы</li>
              <li>Интеграция с существующей инфраструктурой</li>
              <li>CRM, ERP и отраслевые решения</li>
              <li>Автоматизация бизнес-процессов</li>
              <li>Миграция в облако и поддержка</li>
              <li>Agile-процессы и прозрачная отчётность</li>
            </ul>
          </div>
        </section>

        <Block11 />
      </main>
    </>
  )
}
