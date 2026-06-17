import { useEffect, useState } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import Header from '../components/Header'
import SEO from '../components/SEO/SEO'
import { getTeamMemberById } from '../data/team'
import { PROJECTS } from '../data/projects'
import './TeamMemberPortfolioPage.css'

function getInitials(name) {
  return name
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export default function TeamMemberPortfolioPage() {
  const { id } = useParams()
  const location = useLocation()
  const member = getTeamMemberById(id)
  const [expandedIndex, setExpandedIndex] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!member) {
    return (
      <>
        <Header />
        <main className="page-portfolio">
          <div className="page-portfolio__inner">
            <p className="page-portfolio__error">Участник не найден</p>
            <Link to="/team" className="page-portfolio__btn">← Назад к команде</Link>
          </div>
        </main>
      </>
    )
  }

  const portfolio = member.portfolio || {}
  const { about = '', education = [], achievements: rawAchievements = [], diplomas = [], video = null, projects: projectIds = [] } = portfolio
  const memberProjects = projectIds.length > 0 ? PROJECTS.filter((p) => projectIds.includes(p.id)) : []
  const achievements = rawAchievements.length > 0
    ? rawAchievements
    : diplomas.map((d) => ({ ...d, type: 'diploma', image: null }))

  return (
    <>
      <SEO
        title={`${member.name} — ${member.role}`}
        description={`Портфолио ${member.name}, ${member.role} в Авенир.`}
        path={location.pathname}
      />
      <Header />
      <main className="page-portfolio">
        <div className="page-portfolio__inner">
          <Link to="/team" className="page-portfolio__back">
            ← Назад к команде
          </Link>

          <header className="page-portfolio__hero">
            <div className="page-portfolio__avatar">
              {member.avatar ? (
                <img src={member.avatar} alt="" className="page-portfolio__avatar-img" />
              ) : (
                <div className="page-portfolio__avatar-placeholder">
                  <span className="page-portfolio__avatar-initials">{getInitials(member.name)}</span>
                </div>
              )}
            </div>
            <h1 className="page-portfolio__name">{member.name}</h1>
            <p className="page-portfolio__role">{member.role}</p>
          </header>

          {member.links?.length > 0 && (
            <section className="page-portfolio__section">
              <h2 className="page-portfolio__section-title">Ссылки</h2>
              <div className="page-portfolio__links">
                {member.links.map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    className="page-portfolio__link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </section>
          )}

          {about && (
            <section className="page-portfolio__section">
              <h2 className="page-portfolio__section-title">О себе</h2>
              <p className="page-portfolio__about">{about}</p>
            </section>
          )}

          {education?.length > 0 && (
            <section className="page-portfolio__section">
              <h2 className="page-portfolio__section-title">Образование</h2>
              <ul className="page-portfolio__education">
                {education.map((item, i) => (
                  <li key={i} className="page-portfolio__education-item">
                    <span className="page-portfolio__education-title">{item.title}</span>
                    <span className="page-portfolio__education-meta">{item.institution} · {item.year}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {achievements?.length > 0 && (
            <section className="page-portfolio__section">
              <h2 className="page-portfolio__section-title">Достижения</h2>
              <ul className="page-portfolio__achievements">
                {achievements.map((item, i) => (
                  <li
                    key={i}
                    className={`page-portfolio__achievement ${expandedIndex === i ? 'page-portfolio__achievement_expanded' : ''}`}
                  >
                    <button
                      type="button"
                      className="page-portfolio__achievement-btn"
                      onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
                    >
                      <span className="page-portfolio__achievement-type">
                        {item.type === 'certificate' ? 'Сертификат' : item.type === 'work' ? 'Опыт' : 'Диплом'}
                      </span>
                      <span className="page-portfolio__achievement-title">{item.title}</span>
                      <span className="page-portfolio__achievement-meta">{item.institution} · {item.year}</span>
                      <span className="page-portfolio__achievement-chevron">{expandedIndex === i ? '−' : '+'}</span>
                    </button>
                    {expandedIndex === i && (
                      <div className="page-portfolio__achievement-preview">
                        {item.image ? (
                          <img src={item.image} alt={item.title} className="page-portfolio__achievement-img" />
                        ) : (
                          <div className="page-portfolio__achievement-placeholder">
                            <span>Фото диплома / сертификата</span>
                            <span className="page-portfolio__achievement-placeholder-hint">Изображение будет отображаться здесь</span>
                          </div>
                        )}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {memberProjects.length > 0 && (
            <section className="page-portfolio__section" aria-label="Участие в проектах">
              <h2 className="page-portfolio__section-title">Участие в проектах</h2>
              <ul className="page-portfolio__projects">
                {memberProjects.map((project) => {
                  const externalLink = project.links?.find((l) => l.href && l.href !== '#')
                  return (
                    <li key={project.id} className="page-portfolio__project-item">
                      <article className="page-portfolio__project-card">
                        <div className="page-portfolio__project-photo">
                          {project.image ? (
                            <img src={project.image} alt={project.name} className="page-portfolio__project-img" />
                          ) : (
                            <div className="page-portfolio__project-placeholder" aria-hidden />
                          )}
                        </div>
                        <div className="page-portfolio__project-info">
                          <h3 className="page-portfolio__project-name">{project.name}</h3>
                          <p className="page-portfolio__project-desc">{project.description}</p>
                          <div className="page-portfolio__project-actions">
                            <Link to={`/projects/${project.id}`} className="page-portfolio__project-btn">
                              Страница проекта
                            </Link>
                            {externalLink && (
                              <a
                                href={externalLink.href}
                                className="page-portfolio__project-btn page-portfolio__project-btn_secondary"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {externalLink.label}
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    </li>
                  )
                })}
              </ul>
            </section>
          )}

          {video && (
            <section className="page-portfolio__section">
              <h2 className="page-portfolio__section-title">Видео</h2>
              <div className="page-portfolio__video-wrap">
                <iframe
                  src={video}
                  title="Видео"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="page-portfolio__video"
                />
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  )
}
