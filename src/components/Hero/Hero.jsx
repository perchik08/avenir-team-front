import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { HOME_HERO } from '../../data/homeLanding'
import './Hero.css'
import group2087327010 from '../../assets/Group 2087327010.png'
import group2087327011 from '../../assets/Group 2087327011.png'
import group2087327012 from '../../assets/Group 2087327012.png'
import group2087327013 from '../../assets/Group 2087327013.png'
import krugKrutoi from '../../assets/krug krutoi.png'

// Координаты каждой группы — можно править по отдельности (px)
const GROUP_COORDS = {
  tr: { top: 0, right: 0, width: 436, height: 355.308 },
  br: { bottom: 0, right: 0, width: 436, height: 355.308 },
  bl: { bottom: 0, left: 0, width: 436, height: 355.308 },
  tl: { top: 0, left: 0, width: 436, height: 355.308 },
}

// ========== Шестиугольники по бокам (krug krutoi) — размер ×3, ближе к краям ==========
const COLORIZED_COORDS = {
  right: {
    right: -380,
    top: '50%',
    width: 710,   // 470 × 3
    height: 1696,  // ~899 × 3
    rotate: 0,
  },
  left: {
    left: -380,
    top: '50%',
    width: 710,   // 430 × 3
    height: 1696,  // 710 × 3
    rotate: 0,
  },
}

function groupStyle(coords) {
  return {
    width: coords.width,
    height: coords.height,
    ...(coords.top !== undefined && { top: coords.top }),
    ...(coords.right !== undefined && { right: coords.right }),
    ...(coords.bottom !== undefined && { bottom: coords.bottom }),
    ...(coords.left !== undefined && { left: coords.left }),
  }
}

// Собирает стили для дуги из COLORIZED_COORDS (вертикальное центрирование + rotate)
function colorizedStyle(coords) {
  return {
    width: coords.width,
    height: coords.height,
    ...(coords.top !== undefined && { top: coords.top }),
    ...(coords.right !== undefined && { right: coords.right }),
    ...(coords.left !== undefined && { left: coords.left }),
    transform: `translateY(-50%) rotate(${coords.rotate}deg)`, // -50% центрирует по вертикали
  }
}

const TYPEWRITER_TAGLINE = HOME_HERO.tagline

export default function Hero() {
  const [visibleLength, setVisibleLength] = useState(0)

  useEffect(() => {
    if (visibleLength >= TYPEWRITER_TAGLINE.length) return
    const timeout = setTimeout(() => {
      setVisibleLength((prev) => prev + 1)
    }, 80 + Math.random() * 40)
    return () => clearTimeout(timeout)
  }, [visibleLength])

  return (
    <section className="hero">
      <div className="hero__inner">
        <div className="hero__group hero__group--tr" style={groupStyle(GROUP_COORDS.tr)} aria-hidden="true">
          <img src={group2087327010} alt="" className="hero__group-img" decoding="async" fetchPriority="low" />
        </div>
        <div className="hero__group hero__group--br" style={groupStyle(GROUP_COORDS.br)} aria-hidden="true">
          <img src={group2087327011} alt="" className="hero__group-img" decoding="async" fetchPriority="low" />
        </div>
        <div className="hero__group hero__group--bl" style={groupStyle(GROUP_COORDS.bl)} aria-hidden="true">
          <img src={group2087327012} alt="" className="hero__group-img" decoding="async" fetchPriority="low" />
        </div>
        <div className="hero__group hero__group--tl" style={groupStyle(GROUP_COORDS.tl)} aria-hidden="true">
          <img src={group2087327013} alt="" className="hero__group-img" decoding="async" fetchPriority="low" />
        </div>
        <div className="hero__colorized hero__colorized--right" style={colorizedStyle(COLORIZED_COORDS.right)} aria-hidden="true">
          <img
            src={krugKrutoi}
            alt=""
            className="hero__colorized-img"
            decoding="async"
            fetchPriority="low"
          />
        </div>
        <div className="hero__colorized hero__colorized--left" style={colorizedStyle(COLORIZED_COORDS.left)} aria-hidden="true">
          <img
            src={krugKrutoi}
            alt=""
            className="hero__colorized-img"
            decoding="async"
            fetchPriority="low"
          />
        </div>
        {/* Центральный блок с текстом и кнопкой */}
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__frame hero__frame-5595">
            {/* Frame 1321315594 — заголовок и подзаголовок */}
            <div className="hero__frame hero__frame-5594">
              <p className="hero__tagline">
                {TYPEWRITER_TAGLINE.slice(0, visibleLength)}
                {visibleLength < TYPEWRITER_TAGLINE.length && (
                  <span className="hero__tagline-cursor">|</span>
                )}
              </p>
              <h1 className="hero__title">{HOME_HERO.title}</h1>
            </div>
            {/* Frame 1321315590 — обёртка кнопки */}
            <div className="hero__frame hero__frame-5590">
              <a href="#request" className="hero__btn hero__frame-5575">
                {HOME_HERO.cta}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
