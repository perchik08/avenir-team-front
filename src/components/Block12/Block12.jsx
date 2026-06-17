import { useState } from 'react'
import { motion } from 'motion/react'
import { HOME_FAQ } from '../../data/homeLanding'
import './Block12.css'

import iconAdd from '../../assets/Add.png'
import iconClose from '../../assets/Close.png'

const FAQ_ITEMS = HOME_FAQ.items.map((item, index) => ({ ...item, id: index + 1 }))

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
}

const titleVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
}

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Block12() {
  const [openId, setOpenId] = useState(null)

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <motion.section
      id="faq"
      className="block12"
      aria-label="Часто задаваемые вопросы"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={sectionVariants}
    >
        <motion.div className="block12__inner" variants={sectionVariants}>
        <motion.h2 className="block12__title" variants={titleVariants}>
          {HOME_FAQ.title}
        </motion.h2>

        <motion.div className="block12__list" role="list" variants={listVariants}>
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openId === item.id
            const num = String(index + 1).padStart(2, '0')
            return (
              <motion.div
                key={item.id}
                className={`block12__item ${isOpen ? 'block12__item--open' : ''}`}
                variants={itemVariants}
              >
                {index > 0 && <div className="block12__line" aria-hidden />}
                <button
                  type="button"
                  className={`block12__question ${isOpen ? 'block12__question--open' : ''}`}
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`block12-answer-${item.id}`}
                  id={`block12-question-${item.id}`}
                >
                  <span className="block12__num">{num}</span>
                  <span className="block12__question-text">{item.question}</span>
                  <img
                    src={isOpen ? iconClose : iconAdd}
                    alt=""
                    className="block12__icon"
                    width={20}
                    height={20}
                    aria-hidden
                  />
                </button>
                <div
                  id={`block12-answer-${item.id}`}
                  className={`block12__answer-wrapper ${isOpen ? 'block12__answer-wrapper--open' : ''}`}
                  role="region"
                  aria-labelledby={`block12-question-${item.id}`}
                  aria-hidden={!isOpen}
                >
                  <p className="block12__answer">{item.answer}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </motion.div>
    </motion.section>
  )
}
