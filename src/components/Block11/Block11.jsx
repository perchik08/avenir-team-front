import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import RequestForm from '../RequestForm/RequestForm'
import { HOME_REQUEST } from '../../data/homeLanding'
import './Block11.css'

import bgImage from '../../assets/Frame 1321315602.png'

const CATEGORIES = HOME_REQUEST.categories
const THANK_YOU_BENEFITS = HOME_REQUEST.successBenefits

const thankYouOverlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
}

const thankYouModalVariants = {
  hidden: { opacity: 0, scale: 0.96, y: 16 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { staggerChildren: 0.06, delayChildren: 0.08 },
  },
  exit: { opacity: 0, scale: 0.98, y: 8 },
}

const thankYouItemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0 },
}

export default function Block11() {
  const [selectedCategories, setSelectedCategories] = useState([CATEGORIES[0]])
  const [showThankYou, setShowThankYou] = useState(false)

  const toggleCategory = (label) => {
    setSelectedCategories((prev) => (
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    ))
  }

  const sourceLabel = selectedCategories.length > 0
    ? selectedCategories.join(', ')
    : 'Без выбранного направления'

  useEffect(() => {
    if (showThankYou) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prev
      }
    }
  }, [showThankYou])

  return (
    <motion.section
      id="request"
      className="block11"
      aria-label="Оставить заявку на разработку"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="block11__frame">
        <img
          src={bgImage}
          alt=""
          className="block11__bg"
          aria-hidden
          loading="lazy"
          decoding="async"
          fetchPriority="low"
        />

        <motion.div
          className="block11__inner"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <div className="block11__left">
            <h2 className="block11__title">{HOME_REQUEST.title}</h2>
            <p className="block11__subtitle">{HOME_REQUEST.subtitle}</p>

            <div className="block11__buttons">
              <div className="block11__buttons-row">
                {CATEGORIES.slice(0, 3).map((label) => (
                  <button
                    key={label}
                    type="button"
                    className={`block11__btn ${selectedCategories.includes(label) ? 'block11__btn--active' : ''}`}
                    onClick={() => toggleCategory(label)}
                    aria-pressed={selectedCategories.includes(label)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="block11__buttons-row">
                {CATEGORIES.slice(3, 6).map((label) => (
                  <button
                    key={label}
                    type="button"
                    className={`block11__btn ${selectedCategories.includes(label) ? 'block11__btn--active' : ''}`}
                    onClick={() => toggleCategory(label)}
                    aria-pressed={selectedCategories.includes(label)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <RequestForm
            formIdPrefix="block11"
            sourceLabel={sourceLabel}
            selectedProjectDirection={sourceLabel}
            className="block11__form"
            classPrefix="block11"
            onSuccess={() => setShowThankYou(true)}
          />

          <AnimatePresence>
            {showThankYou && (
              <motion.div
                className="block11__thank-you-overlay"
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={thankYouOverlayVariants}
                transition={{ duration: 0.25 }}
                onClick={() => setShowThankYou(false)}
                role="dialog"
                aria-modal="true"
                aria-labelledby="block11-thank-you-title"
              >
                <motion.div
                  className="block11__thank-you"
                  variants={thankYouModalVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  data-goal="lead"
                  id="thank-you-lead"
                >
                  <button
                    type="button"
                    className="block11__thank-you-close"
                    onClick={() => setShowThankYou(false)}
                    aria-label="Закрыть"
                  />
                  <h2 id="block11-thank-you-title" className="block11__thank-you-title">
                    {HOME_REQUEST.successTitle}
                  </h2>
                  {HOME_REQUEST.successText.map((text) => (
                    <p key={text} className="block11__thank-you-text">
                      {text}
                    </p>
                  ))}
                  <h3 className="block11__thank-you-subtitle">Почему выбирают нас:</h3>
                  <motion.ul
                    className="block11__thank-you-list"
                    variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
                  >
                    {THANK_YOU_BENEFITS.map((text, i) => (
                      <motion.li
                        key={i}
                        className="block11__thank-you-item"
                        variants={thankYouItemVariants}
                      >
                        <span className="block11__thank-you-icon" aria-hidden />
                        {text}
                      </motion.li>
                    ))}
                  </motion.ul>
                  <p className="block11__thank-you-closing">
                    {HOME_REQUEST.successClosing}
                  </p>
                  <div className="block11__thank-you-actions">
                    <button
                      type="button"
                      className="block11__thank-you-btn block11__thank-you-btn--primary"
                      onClick={() => setShowThankYou(false)}
                    >
                      Вернуться на сайт
                    </button>
                    <Link
                      to="/projects"
                      className="block11__thank-you-btn block11__thank-you-btn--secondary"
                      onClick={() => setShowThankYou(false)}
                    >
                      Смотреть кейсы
                    </Link>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.section>
  )
}
