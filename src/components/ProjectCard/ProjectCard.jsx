import { useRef, useEffect, useState, forwardRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { PROJECT_MANAGER_CONTACT } from '../../data/projects'

function WinbiCard({ project, visible, delayMs, fromPath }, ref) {
  const navigate = useNavigate()

  const handleOpenProject = () => {
    navigate(`/projects/${project.id}`, { state: { from: fromPath } })
  }

  const handleCardKeyDown = (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    handleOpenProject()
  }

  return (
    <article
      ref={ref}
      className={`block7__card block7__card_winbi block7__card_animated ${visible ? 'block7__card_visible' : ''}`}
      style={{ transitionDelay: `${delayMs}ms` }}
      onClick={handleOpenProject}
      onKeyDown={handleCardKeyDown}
      role="link"
      tabIndex={0}
    >
      <div className="block7__card-winbi-inner">
        <a
          href={PROJECT_MANAGER_CONTACT.href}
          target="_blank"
          rel="noreferrer"
          className="block7__card-winbi-more block7__card-winbi-more_desktop block7__card-winbi-more_tg"
          onClick={(e) => e.stopPropagation()}
        >
          {PROJECT_MANAGER_CONTACT.label}
        </a>
        <div className="block7__card-winbi-content">
          <div className="block7__card-winbi-header">
            <h3 className="block7__card-winbi-title">{project.name}</h3>
            <a
              href={PROJECT_MANAGER_CONTACT.href}
              target="_blank"
              rel="noreferrer"
              className="block7__card-winbi-more block7__card-winbi-more_mobile block7__card-winbi-more_tg"
              onClick={(e) => e.stopPropagation()}
            >
              {PROJECT_MANAGER_CONTACT.label}
            </a>
          </div>
          <p className="block7__card-winbi-paragraph">{project.description}</p>
          <span className="block7__card-winbi-label">Задача</span>
          <p className="block7__card-winbi-text block7__card-winbi-task">{project.task}</p>
          <div className="block7__card-winbi-actions">
            <div className="block7__card-winbi-pill block7__card-winbi-pill_goal">
              <span className="block7__card-winbi-pill-label">Цель</span>
              <p className="block7__card-winbi-pill-text">{project.goal}</p>
            </div>
            <div className="block7__card-winbi-pill block7__card-winbi-pill_result">
              <span className="block7__card-winbi-pill-label">Результат</span>
              <p className="block7__card-winbi-pill-text">{project.result}</p>
            </div>
          </div>
        </div>
        <div className="block7__card-winbi-media">
          {project.image ? (
            <img src={project.image} alt="" className="block7__card-winbi-img" />
          ) : (
            <div className="block7__card-winbi-placeholder" aria-hidden />
          )}
        </div>
      </div>
    </article>
  )
}

const WinbiCardWithRef = forwardRef(WinbiCard)

export default function ProjectCard({ project, index = 0, staggerOnScroll = false }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const location = useLocation()
  const fromPath = location.pathname

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const delayMs = staggerOnScroll ? Math.min(index * 70, 500) : (index % 3) * 120

  return (
    <WinbiCardWithRef project={project} ref={ref} visible={visible} delayMs={delayMs} fromPath={fromPath} />
  )
}
