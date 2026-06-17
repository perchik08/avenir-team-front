import { motion } from 'motion/react'
import './Block9.css'

import bgImage from '../../assets/Frame 1321315633.png'
import logoIcon from '../../assets/Rectangle 7.png'
import logoText from '../../assets/avenir team.png'
import cardDecoImg from '../../assets/snapedit_1769454870445-Photoroom 1.png'
import cardDecoImg2 from '../../assets/guiliuh;uh.png'
import { HOME_TEAM } from '../../data/homeLanding'

export default function Block9() {
  return (
    <motion.div
      className="block9__wrapper"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
    <section className="block9" aria-label="О команде Avenir">
      <div className="block9__bg" aria-hidden>
        <img
          src={bgImage}
          alt=""
          className="block9__bg-image"
          loading="lazy"
          decoding="async"
          fetchPriority="low"
        />
      </div>

      <div className="block9__inner">
        <motion.div
          className="block9__frame"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.header className="block9__header" variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } }}>
            <div className="block9__logo">
              <img src={logoIcon} alt="" className="block9__logo-icon" />
              <img src={logoText} alt="Авенир" className="block9__logo-text" />
            </div>
            <div className="block9__header-line" aria-hidden />
            <p className="block9__header-desc">
              {HOME_TEAM.description}
            </p>
          </motion.header>

          <motion.div className="block9__cards" variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45 } } }}>
            <motion.div className="block9__card block9__card--years" whileHover={{ y: -4 }} transition={{ duration: 0.25 }}>
              <div className="block9__card-content">
                <h3 className="block9__card-title">
                  <span className="block9__card-title-accent">{HOME_TEAM.cards[0].accent}</span>
                  <br />
                  {HOME_TEAM.cards[0].title}
                </h3>
                <p className="block9__card-desc">
                  {HOME_TEAM.cards[0].description}
                </p>
              </div>
              <div className="block9__card-deco" aria-hidden>
                <img src={cardDecoImg} alt="" loading="lazy" decoding="async" fetchPriority="low" />
              </div>
            </motion.div>
            <motion.div className="block9__card block9__card--specialists" whileHover={{ y: -4 }} transition={{ duration: 0.25 }}>
              <div className="block9__card-content">
                <h3 className="block9__card-title">
                  <span className="block9__card-title-accent">{HOME_TEAM.cards[1].accent}</span>
                  <br />
                  {HOME_TEAM.cards[1].title}
                </h3>
                <p className="block9__card-desc">
                  {HOME_TEAM.cards[1].description}
                </p>
              </div>
              <div className="block9__card-deco" aria-hidden>
                <img src={cardDecoImg2} alt="" loading="lazy" decoding="async" fetchPriority="low" />
              </div>
            </motion.div>
          </motion.div>

          <motion.p className="block9__footer" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.4, delay: 0.15 } } }}>
            {HOME_TEAM.footer}
          </motion.p>
        </motion.div>
      </div>
    </section>
    </motion.div>
  )
}
