import { motion } from 'motion/react'
import './Block6.css'

import stepImage1 from '../../assets/Image.png'
import stepImage2 from '../../assets/Image2.png'
import stepImage3 from '../../assets/Image3.png'

const CARDS = [
  {
    img: stepImage1,
    title: 'Консультация',
    text: 'Расскажите нам о целях бизнеса и ожиданиях от проекта',
  },
  {
    img: stepImage2,
    title: 'Детализация проекта и команды',
    text: 'Определяем параметры и формируем команду',
  },
  {
    img: stepImage3,
    title: 'Запуск и гибкое управление',
    text: 'Оперативный старт, постоянная информированность, корректировки по ходу работы',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Block6() {
  return (
    <motion.section
      className="block6"
      aria-label="Наш процесс сотрудничества"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={containerVariants}
    >
      <div className="block6__inner">
        <motion.div className="block6__left" variants={itemVariants}>
          <h2 className="block6__title">Наш процесс сотрудничества</h2>
          <p className="block6__subtitle">
            Мы&nbsp;сотрудничаем со&nbsp;всеми и&nbsp;с&nbsp;радостью берёмся за&nbsp;задачи разной
            сложности
          </p>
        </motion.div>

        <motion.div className="block6__right" variants={containerVariants}>
          {CARDS.map((card, index) => (
            <motion.article
              key={index}
              className="block6-card"
              variants={itemVariants}
              whileHover={{ x: 8 }}
              transition={{ duration: 0.25 }}
            >
              <img src={card.img} alt="" className="block6-card__image" />
              <div className="block6-card__content">
                <h3 className="block6-card__title">{card.title}</h3>
                <p className="block6-card__text">{card.text}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}

