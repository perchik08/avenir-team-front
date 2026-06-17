'use client'

import { motion, type Variants } from 'framer-motion'

type ProcessStep = {
  number: string
  title: string
  what: string
  result: string
}

const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Знакомство и задача',
    what: 'Обсуждаем цели, ограничения, сроки и текущую ситуацию.',
    result: 'Понимаем, какой формат работы подходит.',
  },
  {
    number: '02',
    title: 'Оценка и план',
    what: 'Формируем состав команды, этапы, сроки и предварительную стоимость.',
    result: 'Коммерческое предложение или план работ.',
  },
  {
    number: '03',
    title: 'Дизайн и проектирование',
    what: 'Прорабатываем сценарии, структуру, интерфейсы и логику продукта.',
    result: 'Прототипы, дизайн или техническое описание.',
  },
  {
    number: '04',
    title: 'Разработка',
    what: 'Собираем продукт итерациями и показываем промежуточные результаты.',
    result: 'Рабочий продукт или MVP.',
  },
  {
    number: '05',
    title: 'Запуск и поддержка',
    what: 'Помогаем с релизом, исправлениями, аналитикой и развитием.',
    result: 'Продукт работает и развивается.',
  },
]

const leftVariants: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

const timelineVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const stepVariants: Variants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.56,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export function ProjectLaunchProcessSection() {
  return (
    <section className="block6" aria-labelledby="project-launch-process-title">
      <div className="block6__inner">
        <motion.div
          className="block6__left"
          variants={leftVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2 id="project-launch-process-title" className="block6__title">Как мы запускаем проект</h2>
          <p className="block6__subtitle">
            Мы не пропадаем после брифа: фиксируем договорённости, показываем промежуточные результаты и держим заказчика в курсе по ходу работы.
          </p>
          <a href="#request-form" className="block6__cta">Обсудить проект</a>
        </motion.div>

        <motion.div
          className="block6__timeline"
          variants={timelineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div
            className="block6__line"
            aria-hidden
            initial={{ scaleY: 0, opacity: 0 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="block6__steps">
            {processSteps.map((step) => (
              <motion.article key={step.number} className="block6-step" variants={stepVariants}>
                <div className="block6-step__number" aria-hidden>{step.number}</div>
                <div className="block6-step__card">
                  <h3 className="block6-step__title">{step.title}</h3>
                  <p className="block6-step__text">{step.what}</p>
                  <div className="block6-step__result">
                    <span>{step.result}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
