import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { HOME_SERVICES } from '../../data/homeLanding'
import './Block4.css'
import block4Image from '../../assets/telegram-cloud-document-2-5318850996439387666 1.png'
import iconArrow from '../../assets/Frame 1321315585.png'

const TYPEWRITER_TEXT = HOME_SERVICES.title

/* Позиции кнопок вокруг центра (можно править left/top в % для сдвига) */
/* underImage: true — кнопка над дымкой, но под центральным фото */
const BLOCK4_BUTTONS = [
  { id: 1, label: HOME_SERVICES.items[2], style: { left: '14%', top: '30%' } },
  { id: 2, label: HOME_SERVICES.items[3], style: { left: '12%', top: '62%' }, underImage: true },
  { id: 3, label: HOME_SERVICES.items[5], style: { left: '26%', top: '72%' } },
  { id: 4, label: HOME_SERVICES.items[6], style: { right: '30%', top: '72%', left: 'auto' }, underImage: true },
  { id: 5, label: HOME_SERVICES.items[4], style: { right: '16%', top: '62%', left: 'auto' } },
  { id: 6, label: HOME_SERVICES.items[1], style: { right: '22%', top: '30%', left: 'auto' }, underImage: true },
  { id: 7, label: HOME_SERVICES.items[0], style: { left: '48%', top: '20%' } },
]

export default function Block4() {
  const [visibleLength, setVisibleLength] = useState(0)

  useEffect(() => {
    if (visibleLength >= TYPEWRITER_TEXT.length) return
    const timeout = setTimeout(() => {
      setVisibleLength((prev) => prev + 1)
    }, 80 + Math.random() * 40)
    return () => clearTimeout(timeout)
  }, [visibleLength])

  return (
    <motion.section
      className="block4"
      aria-label="Avenir заботится обо всём"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
    >
      <div className="block4__ellipse" aria-hidden="true" />
      <p className="block4__bg-text" aria-hidden="true">
        {TYPEWRITER_TEXT.slice(0, visibleLength)}
        {visibleLength < TYPEWRITER_TEXT.length && (
          <span className="block4__bg-text-cursor">|</span>
        )}
      </p>
      <div className="block4__center-img-wrap">
        <img src={block4Image} alt="" className="block4__center-img" />
      </div>
      {/* Кнопки под фото: UI/UX дизайн, Миграция в облако, Поддержка продукта/ПО (над дымкой) */}
      <div className="block4__buttons block4__buttons--under" aria-label="Услуги">
        {BLOCK4_BUTTONS.filter(b => b.underImage).map(({ id, label, style }) => (
          <a
            key={id}
            href="#request"
            className={`block4__btn${id === 4 ? ' block4__btn--migration' : ''}${id === 7 ? ' block4__btn--centered' : ''}`}
            style={style}
          >
            <span className="block4__btn-text">{label}</span>
            <img src={iconArrow} alt="" className="block4__btn-icon" />
          </a>
        ))}
      </div>
      {/* Кнопки поверх фото */}
      <div className="block4__buttons block4__buttons--over" aria-label="Услуги">
        {BLOCK4_BUTTONS.filter(b => !b.underImage).map(({ id, label, style }) => (
          <a
            key={id}
            href="#request"
            className={`block4__btn${id === 4 ? ' block4__btn--migration' : ''}${id === 7 ? ' block4__btn--centered' : ''}`}
            style={style}
          >
            <span className="block4__btn-text">{label}</span>
            <img src={iconArrow} alt="" className="block4__btn-icon" />
          </a>
        ))}
      </div>
    </motion.section>
  )
}
