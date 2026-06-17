import { Link } from 'react-router-dom'
import Header from '../Header'
import { getProjectById } from '../../data/projects'
import { useEffect } from 'react'
import fonCardImg from '../../assets/fon_card.png'
import './WinbiCase.css'

export default function WinbiCase() {
  const project = getProjectById(1)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Header />
      <main className="winbi-case">
        <Link to="/projects" className="winbi-case__back">
          ← Назад к проектам
        </Link>

        <div className="winbi-case__vector-parent">
          {/* Two fon_card images - side by side, 0 gap */}
          <img className="winbi-case__frame-child" src={fonCardImg} alt="" />
          <img className="winbi-case__frame-item" src={fonCardImg} alt="" />

          {/* Left column - text content */}
          <h1 className="winbi-case__title">{project.name}</h1>
          <p className="winbi-case__paragraph">{project.description}</p>

          <h2 className="winbi-case__div winbi-case__div_task">Задача</h2>
          <p
            className="winbi-case__task-text"
            dangerouslySetInnerHTML={{
              __html: project.task.replace(
                /в проект заказчика и разработать/,
                'в проект заказчика <br/>и разработать'
              ),
            }}
          />

          <h2 className="winbi-case__div winbi-case__div_goal">Цель</h2>
          <p className="winbi-case__goal-text">{project.goal}</p>

          {/* Result block - overlays on cards */}
          <div className="winbi-case__parent">
            <div className="winbi-case__parent-div">Результат</div>
            <div className="winbi-case__mvp">{project.result}</div>
          </div>

          {/* Main right image - overlaps left by 66px */}
          <div className="winbi-case__icon-wrap">
            <img
              className="winbi-case__icon"
              src={project.image}
              alt=""
            />
          </div>

          {/* Mobile mockup */}
          <img
            className="winbi-case__mobile-mockup"
            src={project.image}
            alt=""
          />

          {/* Decorative blur */}
          <div className="winbi-case__frame-inner" aria-hidden />
        </div>
      </main>
    </>
  )
}
