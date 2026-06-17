import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import logoUrl from '../../assets/Logo.svg'
import { HOME_HEADER_NAV } from '../../data/homeLanding'
import './Header.css'

const NAV_ITEMS = HOME_HEADER_NAV
/*const NAV_ROUTES = [
  { path: '/team', label: 'Команда' },
  { path: '/projects', label: 'Проекты' },
]*/

export default function Header() {
  const [activeId, setActiveId] = useState('about')

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map(({ id }) => id)

    const updateActive = () => {
      const headerHeight = 100
      let active = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= headerHeight) active = id
      }
      setActiveId(active)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [])

  return (
    <motion.header
      className="header"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="header__inner">
        <Link to="/" className="header__logo" aria-label="Авенир — на главную">
          <img
            src={logoUrl}
            alt="Авенир"
            className="header__logo-img"
            width={208}
            height={24}
          />
        </Link>
        <nav className="header__nav" aria-label="Основное меню">
          <div className="header__nav-bar">
            <ul className="header__nav-list">
              {NAV_ITEMS.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={`header__nav-link ${activeId === id ? 'header__nav-link--active' : ''}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <div className="header__cta">
          <a href="#request" className="header__btn">
            Оценить проект
          </a>
        </div>
      </div>
    </motion.header>
  )
}
