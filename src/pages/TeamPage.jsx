import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import TeamMemberCard from '../components/TeamMemberCard/TeamMemberCard'
import { TEAM, TEAM_HERO_IMAGE } from '../data/team'
import floatAssetLeft from '../assets/_ (12) (Colorized).png'
import floatAssetRight from '../assets/_ (12) (Colorized)-1.png'
import './TeamPage.css'

const FLOAT_COUNT = 6
const isRight = (i) => i === 1 || i === 3 || i === 5

export default function TeamPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Header />
      <main className="page-team">
        <div className="page-team__floats" aria-hidden>
          {Array.from({ length: FLOAT_COUNT }, (_, i) => (
            <div
              key={i}
              className={`page-team__float page-team__float_${i + 1}`}
            >
              <img
                src={isRight(i) ? floatAssetRight : floatAssetLeft}
                alt=""
                className="page-team__float-img"
              />
            </div>
          ))}
        </div>

        {/* Блок с заголовком, фото и текстом */}
        <section className="page-team__hero" aria-label="О команде">
          <div className="page-team__hero-inner">
            <div className="page-team__hero-content">
              <h1 className="page-team__title">Наша команда</h1>
              <Link to="/" className="page-team__btn page-team__btn_secondary">
                На главную
              </Link>
            </div>
            <div className="page-team__hero-photo">
              {TEAM_HERO_IMAGE ? (
                <img src={TEAM_HERO_IMAGE} alt="Команда Avenir" className="page-team__hero-photo-img" />
              ) : null}
            </div>
            <p className="page-team__hero-text">
              Команда крутая — вместе создаём продукты, которыми гордимся
            </p>
          </div>
        </section>

        <section className="page-team__section" aria-label="Участники команды">
          <div className="page-team__inner">
            <ul className="page-team__list">
              {TEAM.map((member, i) => (
                <li key={member.id} className="page-team__item">
                  <TeamMemberCard member={member} index={i} staggerOnScroll />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </>
  )
}
