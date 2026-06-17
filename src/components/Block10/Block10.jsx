import { motion } from 'motion/react'
import { HOME_REVIEWS } from '../../data/homeLanding'
import './Block10.css'

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.18, delayChildren: 0.05 },
  },
}

const titleVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

const rowVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0 },
  },
}

const columnVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Block10() {
  return (
    <motion.section
      id="reviews"
      className="block10"
      aria-label="Отзывы клиентов"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={sectionVariants}
    >
      <motion.div className="block10__inner" variants={sectionVariants}>
        <motion.h2 className="block10__title" variants={titleVariants}>
          {HOME_REVIEWS.title}
        </motion.h2>

        <motion.div className="block10__row block10__row_desktop" variants={rowVariants}>
          {HOME_REVIEWS.items.map((review, key) => (
            <motion.div key={key} className="block10__card" variants={columnVariants}>
              {key % 2 === 0 ? (
                <>
                  <div className="block10__profile">
                    <img
                      src={review.photo}
                      alt=""
                      className="block10__profile-photo"
                    />
                    <div className="block10__profile-text">
                      <p className="block10__profile-name">{review.name}</p>
                      <p className="block10__profile-role">{review.role}</p>
                    </div>
                  </div>
                  <div className="block10__quote">
                    <span className="block10__quote-icon" aria-hidden>{"\u201C"}</span>
                    <p className="block10__quote-text">{review.quote}</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="block10__quote">
                    <span className="block10__quote-icon" aria-hidden>{"\u201C"}</span>
                    <p className="block10__quote-text">{review.quote}</p>
                  </div>
                  <div className="block10__profile">
                    <img
                      src={review.photo}
                      alt=""
                      className="block10__profile-photo"
                    />
                    <div className="block10__profile-text">
                      <p className="block10__profile-name">{review.name}</p>
                      <p className="block10__profile-role">{review.role}</p>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </motion.div>
        {/* 768px: автор + цитата друг за другом, компактнее */}
        <motion.div className="block10__row block10__row_mobile" variants={rowVariants}>
          {HOME_REVIEWS.items.map((review, key) => (
            <motion.div key={key} className="block10__card block10__card_compact" variants={columnVariants}>
              <div className="block10__profile">
                <img
                  src={review.photo}
                  alt=""
                  className="block10__profile-photo"
                />
                <div className="block10__profile-text">
                  <p className="block10__profile-name">{review.name}</p>
                  <p className="block10__profile-role">{review.role}</p>
                </div>
              </div>
              <div className="block10__quote">
                <span className="block10__quote-icon" aria-hidden>{"\u201C"}</span>
                <p className="block10__quote-text">{review.quote}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </motion.section>
  )
}
