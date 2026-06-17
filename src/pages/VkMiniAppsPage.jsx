import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Block11 from '../components/Block11/Block11'
import './ServicePage.css'

export default function VkMiniAppsPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Header />
      <main className="page-service" aria-label="VK Mini Apps">
        <section className="page-service__hero">
          <div className="page-service__hero-inner">
            <Link to="/" className="page-service__btn page-service__btn_secondary page-service__btn_top">
              На главную
            </Link>
            <h1 className="page-service__title">VK Mini Apps</h1>
            <p className="page-service__lead">
              Разрабатываем мини-приложения для экосистемы ВКонтакте: игры, сервисы, викторины
              и бизнес-приложения. Быстрый доступ к аудитории VK без установки отдельного
              приложения — идеально для промо, вовлечения и монетизации.
            </p>
          </div>
        </section>

        <section className="page-service__content">
          <div className="page-service__inner">
            <h2 className="page-service__section-title">Возможности</h2>
            <p className="page-service__content-text">
              VK Mini Apps работают внутри ВКонтакте и VK Мессенджера: пользователи открывают
              приложение в один клик, без скачивания. Поддерживаем авторизацию через VK ID,
              платежи VK Pay и интеграцию с рекламой и аналитикой.
            </p>
            <ul className="page-service__list">
              <li>Мини-игры и развлекательные приложения</li>
              <li>Сервисы и викторины для сообществ</li>
              <li>Бизнес-приложения и формы заявок</li>
              <li>Интеграция VK ID, VK Pay, реклама</li>
              <li>Публикация в каталоге VK Mini Apps</li>
              <li>Поддержка и обновления после запуска</li>
            </ul>
          </div>
        </section>

        <Block11 />
      </main>
    </>
  )
}
