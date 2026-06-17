import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Block11 from '../components/Block11/Block11'
import './ServicePage.css'

export default function MobileDevelopmentPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Header />
      <main className="page-service" aria-label="Мобильная разработка">
        <section className="page-service__hero">
          <div className="page-service__hero-inner">
            <Link to="/" className="page-service__btn page-service__btn_secondary page-service__btn_top">
              На главную
            </Link>
            <h1 className="page-service__title">Мобильная разработка</h1>
            <p className="page-service__lead">
              Разрабатываем нативные и кроссплатформенные мобильные приложения для iOS и Android.
              От идеи и дизайна до публикации в сторах и последующих обновлений — полный цикл
              разработки под ваши требования.
            </p>
          </div>
        </section>

        <section className="page-service__content">
          <div className="page-service__inner">
            <h2 className="page-service__section-title">Направления</h2>
            <p className="page-service__content-text">
              Выбираем подход под задачу: нативная разработка для максимальной производительности
              и доступа к возможностям платформы или кроссплатформа для ускорения вывода продукта
              на обе ОС при ограниченном бюджете.
            </p>
            <ul className="page-service__list">
              <li>Приложения для iOS (Swift) и Android (Kotlin)</li>
              <li>Кроссплатформенная разработка (React Native, Flutter)</li>
              <li>UI/UX под гайдлайны Apple и Google</li>
              <li>Интеграция с бэкендом и API</li>
              <li>Публикация в App Store и Google Play</li>
              <li>Поддержка и обновления после релиза</li>
            </ul>
          </div>
        </section>

        <Block11 />
      </main>
    </>
  )
}
