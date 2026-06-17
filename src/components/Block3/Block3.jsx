import { motion } from 'motion/react'
import { HOME_COLLABORATION } from '../../data/homeLanding'
import './Block3.css'
import cardImg1 from '../../assets/Group 2087327010.png'
import cardImg2 from '../../assets/Rectangle 12.png'

const ArrowIcon = () => (
  <svg className="block3__card-arrow" width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <path d="M8 24L24 8M24 8H14M24 8V18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.45, ease: [0.22, 1, 0.36, 1] } }),
}

export default function Block3() {
  return (
    <motion.section
      id="advantages"
      className="block3"
      aria-label="Модели сотрудничества"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
    >
      <div className="block3__inner">
        <div className="block3__cards">
          <motion.a href="#request" className="block3__card block3__card--1" variants={cardVariants} custom={0} whileHover={{ scale: 1.02 }} transition={{ duration: 0.25 }}>
            <img src={cardImg1} alt="" className="block3__card-deco" aria-hidden />
            <span className="block3__card-text">{HOME_COLLABORATION.cards[0]}</span>
            <ArrowIcon />
          </motion.a>
          <motion.a href="#request" className="block3__card block3__card--2" variants={cardVariants} custom={1} whileHover={{ scale: 1.02 }} transition={{ duration: 0.25 }}>
            <img src={cardImg2} alt="" className="block3__card-deco" aria-hidden />
            <span className="block3__card-text">{HOME_COLLABORATION.cards[1]}</span>
            <ArrowIcon />
          </motion.a>
        </div>
        <motion.div className="block3__content" variants={cardVariants} custom={2}>
          <h2 className="block3__title">{HOME_COLLABORATION.title}</h2>
          <motion.a href="#request" className="block3__btn" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2 }}>
            {HOME_COLLABORATION.cta}
          </motion.a>
        </motion.div>
      </div>
    </motion.section>
  )
}
