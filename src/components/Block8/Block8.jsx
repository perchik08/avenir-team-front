import { motion } from 'motion/react'
import { HOME_ADVANTAGES } from '../../data/homeLanding'
import './Block8.css'

export default function Block8() {
  const cards = [...HOME_ADVANTAGES.cards, ...HOME_ADVANTAGES.cards]

  return (
    <motion.section
      id="why-us"
      className="block8"
      aria-label="Почему мы?"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="block8__inner">
        <motion.h2
          className="block8__title"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          {HOME_ADVANTAGES.title}
        </motion.h2>

        <div className="block8__carousel" aria-label="Карточки преимуществ">
          <div className="block8__track">
            {cards.map((card, index) => (
              <div
                key={`${card.badge}-${index}`}
                className={`block8__card block8__card--${card.variant}`}
                style={
                  card.stackFontSize || card.stackFontSizeTablet || card.stackFontSizeMobile
                    ? {
                        '--block8-stack-font-size': card.stackFontSize,
                        '--block8-stack-font-size-tablet': card.stackFontSizeTablet,
                        '--block8-stack-font-size-mobile': card.stackFontSizeMobile,
                      }
                    : undefined
                }
              >
                <div className="block8__card-badge">
                  <span className="block8__card-badge-text">{card.badge}</span>
                </div>
                {card.emphasis ? (
                  <div className="block8__card-big">
                    <span>{card.emphasis[0]}</span>
                    <span className="block8__card-big-space"> </span>
                    <span className="block8__card-big-accent">{card.emphasis[1]}<br /></span>
                    <span>{card.emphasis[2]}</span>
                  </div>
                ) : null}
                {card.description ? <div className="block8__card-stack">{card.description}</div> : null}
                {card.number ? (
                  <div className="block8__card-number">
                    {card.number}
                    {card.suffix ? <span className="block8__card-number-suffix">{card.suffix}</span> : null}
                  </div>
                ) : null}
                {card.lines ? (
                  <div className="block8__card-stack block8__card-stack--lines">
                    {card.lines.map((line) => (
                      <span key={line}>
                        {line}
                        <br />
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  )
}
