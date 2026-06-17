import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import ProjectCard from '../components/ProjectCard/ProjectCard'
import { PROJECTS } from '../data/projects'
import sideCardImg from '../assets/Nubia-Red-Magic-10-Pro-Stock-Wallpaper.png'
import '../components/Block7/Block7.css'
import './ProjectsPage.css'

export default function ProjectsPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Header />
      <main className="page-projects">
        {/* Карточки по бокам — одна слева, одна справа */}
        <div className="page-projects__side-cards" aria-hidden>
          <div className="page-projects__side-card page-projects__side-card_left">
            <img src={sideCardImg} alt="" className="page-projects__side-card-img" />
          </div>
          <div className="page-projects__side-card page-projects__side-card_right">
            <img src={sideCardImg} alt="" className="page-projects__side-card-img" />
          </div>
        </div>

        <section className="block7 block7_page" aria-label="Все проекты">
          <div className="block7__inner">
            <header className="block7__header block7__header_page">
              <h1 className="block7__title">Все проекты</h1>
              <Link to="/" className="block7__btn block7__btn_secondary">
                На главную
              </Link>
            </header>

            <ul className="block7__list">
              {PROJECTS.map((project, i) => (
                <li key={project.id} className="block7__item">
                  <ProjectCard project={project} index={i} staggerOnScroll />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </>
  )
}
