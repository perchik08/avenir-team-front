import { motion } from 'motion/react'
import { HOME_ABOUT_PREVIEW } from '../../data/homeLanding'
import './Block2.css'

export default function Block2() {
  return (
    <motion.section
      id="about"
      className="block2"
      aria-label="О нас"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="block2__text">
        {HOME_ABOUT_PREVIEW.text}
      </p>
    </motion.section>
  )
}
