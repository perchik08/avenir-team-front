import { motion } from 'motion/react'
import './Block5.css'
import logoReact from '../../assets/62a74dfe223343fbc2207d02 1.png'
import logoNext from '../../assets/icons/Nextjs-logo 1.svg'
import logoVkMini from '../../assets/icons/VK_Mini_Apps_2021 1.svg'
import logoAngular from '../../assets/icons/lockup_angular 1.svg'
import logoVue from '../../assets/icons/vuejs-ar21 1.svg'
import logoPython from '../../assets/icons/python-logo-generic 1.svg'
import logoNode from '../../assets/icons/nodejsDark 1.svg'
import logoPhp from '../../assets/icons/php-logo 1.svg'
import logoJava from '../../assets/icons/java-wordmark 1.svg'
import logoGo from '../../assets/icons/go-logo-white 1.svg'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
}

export default function Block5() {
  return (
    <motion.section
      className="block5"
      aria-label="Технологический стек"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={containerVariants}
    >
      <div className="block5__inner">
        <motion.h2 className="block5__title" variants={itemVariants}>Технологический стек</motion.h2>
        <motion.div className="block5__logos" variants={containerVariants}>
          {/* 1 ряд: React, Next, VK, Angular, Vue */}
          <motion.div className="block5__logo-wrap block5__logo-wrap--react" variants={itemVariants}><img src={logoReact} alt="React" className="block5__logo" /></motion.div>
          <motion.div className="block5__logo-wrap block5__logo-wrap--next" variants={itemVariants}><img src={logoNext} alt="Next.js" className="block5__logo" /></motion.div>
          <motion.div className="block5__logo-wrap block5__logo-wrap--vk" variants={itemVariants}><img src={logoVkMini} alt="VK Mini Apps" className="block5__logo" /></motion.div>
          <motion.div className="block5__logo-wrap block5__logo-wrap--angular" variants={itemVariants}><img src={logoAngular} alt="Angular" className="block5__logo" /></motion.div>
          <motion.div className="block5__logo-wrap block5__logo-wrap--vue" variants={itemVariants}><img src={logoVue} alt="Vue.js" className="block5__logo" /></motion.div>
          {/* 2 ряд: Python, Node, PHP, Java, Go */}
          <motion.div className="block5__logo-wrap block5__logo-wrap--python" variants={itemVariants}><img src={logoPython} alt="Python" className="block5__logo" /></motion.div>
          <motion.div className="block5__logo-wrap block5__logo-wrap--node" variants={itemVariants}><img src={logoNode} alt="Node.js" className="block5__logo" /></motion.div>
          <motion.div className="block5__logo-wrap block5__logo-wrap--php" variants={itemVariants}><img src={logoPhp} alt="PHP" className="block5__logo" /></motion.div>
          <motion.div className="block5__logo-wrap block5__logo-wrap--java" variants={itemVariants}><img src={logoJava} alt="Java" className="block5__logo" /></motion.div>
          <motion.div className="block5__logo-wrap block5__logo-wrap--go" variants={itemVariants}><img src={logoGo} alt="Go" className="block5__logo" /></motion.div>
        </motion.div>
      </div>
    </motion.section>
  )
}

