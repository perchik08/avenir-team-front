import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { PROJECTS } from '../../data/projects'
import ProjectCard from '../ProjectCard/ProjectCard'
import './Block7.css'

const SHOW_ON_HOME = 3

export default function Block7() {
  const projectsToShow = PROJECTS.slice(0, SHOW_ON_HOME)

  return (
    <motion.section
      className="block7"
      aria-label="Наши работы"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="block7__inner">
        <header className="block7__header">
          <h2 className="block7__title">Наши работы</h2>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link to="/projects" className="block7__btn">
              Посмотреть все работы
            </Link>
          </motion.div>
        </header>

        <ul className="block7__list">
          {projectsToShow.map((project, i) => (
            <li key={project.id} className="block7__item">
              <ProjectCard project={project} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </motion.section>
  )
}
