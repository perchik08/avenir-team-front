import { useEffect } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import Header from '../components/Header'
import SEO from '../components/SEO/SEO'
import { getProjectById } from '../data/projects'
import './ProjectPage.css'

export default function ProjectPage() {
  const { id } = useParams()
  const location = useLocation()
  const project = getProjectById(id)
  const backTo = location.state?.from ?? '/projects'
  const backLabel = backTo === '/' ? '← Назад на главную' : '← Назад к проектам'

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!project) {
    return (
      <>
        <Header />
        <main className="page-project">
          <div className="page-project__inner">
            <p className="page-project__error">Проект не найден</p>
            <Link to={backTo} className="page-project__btn">
              {backLabel}
            </Link>
          </div>
        </main>
      </>
    )
  }

  const hasExternalLinks = project.links?.some((l) => l.href && l.href !== '#')

  return (
    <>
      <SEO
        title={project.name}
        description={project.description || `Проект ${project.name} — Авенир`}
        path={location.pathname}
      />
      <Header />
      <main className="page-project">
        <div className="page-project__inner">
          <Link to={backTo} className="page-project__back">
            {backLabel}
          </Link>

          <header className="page-project__hero">
            <div className="page-project__media">
              {project.image ? (
                <img
                  src={project.image}
                  alt=""
                  className="page-project__img"
                />
              ) : (
                <div className="page-project__placeholder" aria-hidden />
              )}
            </div>
            <h1 className="page-project__name">{project.name}</h1>
            {project.description && (
              <p className="page-project__desc">{project.description}</p>
            )}
          </header>

          <section className="page-project__section">
            <h2 className="page-project__section-title">Задача</h2>
            <p className="page-project__text">{project.task}</p>
          </section>

          <section className="page-project__section">
            <h2 className="page-project__section-title">Цель</h2>
            <p className="page-project__text">{project.goal}</p>
          </section>

          <section className="page-project__section page-project__section_result">
            <h2 className="page-project__section-title">Результат</h2>
            <p className="page-project__result">{project.result}</p>
          </section>

          {hasExternalLinks && (
            <section className="page-project__section">
              <h2 className="page-project__section-title">Ссылки</h2>
              <div className="page-project__links">
                {project.links
                  .filter((link) => link.href && link.href !== '#')
                  .map((link, i) => (
                    <a
                      key={i}
                      href={link.href}
                      className="page-project__link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  )
}
