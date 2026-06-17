import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Block11 from '../components/Block11/Block11'
import './ServicePage.css'

export default function WebsitesPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Header />
      <main className="page-service" aria-label="Сайты">
        <section className="page-service__hero">
          <div className="page-service__hero-inner">
            <Link to="/" className="page-service__btn page-service__btn_secondary page-service__btn_top">
              На главную
            </Link>
            <h1 className="page-service__title">Сайты</h1>
            <p className="page-service__lead">
              Создаём современные сайты любой сложности: лендинги, корпоративные порталы,
              интернет-магазины и сервисы с удобным управлением и быстрой загрузкой.
              Дизайн и вёрстка под ваши цели и целевую аудиторию.
            </p>
          </div>
        </section>

        <section className="page-service__content">
          <div className="page-service__inner">
            <h2 className="page-service__section-title">Что мы делаем</h2>
            <p className="page-service__content-text">
              От одностраничного лендинга до многостраничного корпоративного сайта или
              интернет-магазина — подбираем стек и структуру под задачу, делаем адаптивную
              вёрстку и удобную админку.
            </p>
            <ul className="page-service__list">
              <li>Лендинги и посадочные страницы</li>
              <li>Корпоративные сайты и порталы</li>
              <li>Интернет-магазины и каталоги</li>
              <li>UI/UX дизайн и прототипирование</li>
              <li>Адаптивная вёрстка и производительность</li>
              <li>Интеграция с CRM и аналитикой</li>
            </ul>
          </div>
        </section>

        <Block11 />
      </main>
    </>
  )
}
