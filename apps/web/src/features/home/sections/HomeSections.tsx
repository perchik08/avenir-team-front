'use client'

import Image from 'next/image'
import Link from 'next/link'
import { CSSProperties, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Code2, Lightbulb, Rocket, type LucideIcon } from 'lucide-react'
import { OfferCarousel, type Offer } from '@/components/ui/offer-carousel'
import { RequestForm } from '@/features/shared/RequestForm'
import { legacyAsset } from '@/features/shared/assets'
import {
  HOME_ADVANTAGES,
  HOME_REQUEST,
  HOME_REVIEWS,
  HOME_SERVICES,
  HOME_WHAT_WE_DO,
} from '@/features/home/content'

type CssVars = CSSProperties & Record<`--${string}`, string | undefined>

const CASE_CAROUSEL_OFFERS: Offer[] = [
  {
    id: 'panoramic-paddle-court-booking-app',
    imageSrc: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Теннисный корт',
    tag: 'MOBILE',
    title: 'Бронирование теннисных кортов',
    description: 'Разработали iOS и Android-приложение для выбора свободных слотов, онлайн-бронирования и оплаты аренды кортов.',
    brandName: 'Avenir',
    promoCode: 'iOS / Android',
    href: 'https://avenir-team.ru/cases/panoramic-paddle-court-booking-app',
  },
  {
    id: 'tvoya-kolyma-travel-agency-website',
    imageSrc: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Путешественник смотрит на горный пейзаж',
    tag: 'WEB',
    title: 'Сайт для турагентства',
    description: 'Переработали лендинг, добавили админ-панель, SEO и аналитику. Сайт стал управляемым, а продажи выросли на 20%.',
    brandName: 'Avenir',
    promoCode: 'Website / SEO',
    href: 'https://avenir-team.ru/cases/tvoya-kolyma-travel-agency-website',
  },
  {
    id: 'ai-camera-trap-animal-recognition',
    imageSrc: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Дикое животное в естественной среде',
    tag: 'AI',
    title: 'Распознавание животных на фото',
    description: 'Создали веб-сервис с ИИ-модулем, который обрабатывает снимки с фотоловушек и помогает быстрее готовить научные данные.',
    brandName: 'Avenir',
    promoCode: 'AI / Computer Vision',
    href: 'https://avenir-team.ru/cases/ai-camera-trap-animal-recognition',
  },
  {
    id: 'construction-estimate-mobile-app',
    imageSrc: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Строительная площадка с чертежами',
    tag: 'MOBILE',
    title: 'Приложение для строительных смет',
    description: 'Провели продукт от идеи и проверки гипотезы до MVP, который ускоряет работу со сметами и актами внутри компании.',
    brandName: 'Avenir',
    promoCode: 'MVP / PropTech',
    href: 'https://avenir-team.ru/cases/construction-estimate-mobile-app',
  },
  {
    id: 'nutrition-questionnaire-minzdrav-university',
    imageSrc: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Врач работает с цифровой системой',
    tag: 'MEDTECH',
    title: 'Цифровой опросник питания',
    description: 'За 2 месяца разработали MVP веб-системы для врачей: сервис переводит опрос пациента в цифровой формат и формирует рекомендации.',
    brandName: 'Avenir',
    promoCode: 'Web / MVP',
    href: 'https://avenir-team.ru/cases/nutrition-questionnaire-minzdrav-university',
  },
  {
    id: 'remote-workspace-logistics-devops',
    imageSrc: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Серверная инфраструктура',
    tag: 'DEVOPS',
    title: 'Удалённое рабочее пространство',
    description: 'Развернули инфраструктуру для распределённой команды: доступы, права, логирование, резервное копирование и обучение сотрудников.',
    brandName: 'Avenir',
    promoCode: 'Infrastructure / Security',
    href: 'https://avenir-team.ru/cases/remote-workspace-logistics-devops',
  },
  {
    id: 'winbi-real-estate-auction-app',
    imageSrc: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Современный жилой дом',
    tag: 'PROPTECH',
    title: 'Аукцион недвижимости',
    description: 'Подхватили проект после другой команды и довели до MVP: мобильные приложения, веб-сервис и механика торгов недвижимостью.',
    brandName: 'Avenir',
    promoCode: 'Mobile / Web',
    href: 'https://avenir-team.ru/cases/winbi-real-estate-auction-app',
  },
  {
    id: 'annapolis-tourism-mobile-app',
    imageSrc: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Морской курорт и пляж',
    tag: 'GOVTECH',
    title: 'Туристическое приложение для Анапы',
    description: 'Разработали MVP городской туристической экосистемы с маршрутами, бронированием, админ-панелью и ML-рекомендациями.',
    brandName: 'Avenir',
    promoCode: 'Tourism / ML',
    href: 'https://avenir-team.ru/cases/annapolis-tourism-mobile-app',
  },
  {
    id: 'aipsaund-recording-studio-website',
    imageSrc: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Студия звукозаписи',
    tag: 'WEB',
    title: 'Сайт для студии звукозаписи',
    description: 'За 3 недели собрали сайт для новой студии: концепция, дизайн, мобильная адаптация, метрика, SEO и админ-панель.',
    brandName: 'Avenir',
    promoCode: 'Website / UX/UI',
    href: 'https://avenir-team.ru/cases/aipsaund-recording-studio-website',
  },
]

const WHAT_WE_DO_ICONS: LucideIcon[] = [Lightbulb, Code2, Rocket]

export function Block2() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <motion.section id="about" className="block2" aria-label={HOME_WHAT_WE_DO.label} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5 }}>
      <div className="block2__inner">
        <header className="block2__header">
          <h2 className="block2__title">{HOME_WHAT_WE_DO.title}</h2>
        </header>

        <div className="block2__selector" role="list" aria-label="Ключевые направления работы Avenir Team">
          {HOME_WHAT_WE_DO.points.map((item, index) => {
            const Icon = WHAT_WE_DO_ICONS[index]
            const isActive = activeIndex === index

            return (
              <article
                key={item.title}
                className={`block2__option${isActive ? ' block2__option_active' : ''}`}
                role="listitem"
                tabIndex={0}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                onFocus={() => setActiveIndex(index)}
                onBlur={() => setActiveIndex(null)}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setActiveIndex(index)
                  }
                }}
              >
                <div className="block2__option-glow" aria-hidden />
                <div className="block2__option-icon" aria-hidden>
                  <Icon className="block2__option-icon-svg" />
                </div>
                <div className="block2__option-copy">
                  <span className="block2__option-number">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="block2__option-title">{item.title}</h3>
                  <p className="block2__option-description">{item.description}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </motion.section>
  )
}

export function Block4() {
  const [visibleLength, setVisibleLength] = useState(0)

  useEffect(() => {
    if (visibleLength >= HOME_SERVICES.title.length) return
    const timeout = window.setTimeout(() => setVisibleLength((prev) => prev + 1), 85)
    return () => window.clearTimeout(timeout)
  }, [visibleLength])

  const buttons = [
    { id: 1, label: HOME_SERVICES.items[2], style: { left: '14%', top: '30%' } },
    { id: 2, label: HOME_SERVICES.items[3], style: { left: '12%', top: '62%' }, underImage: true },
    { id: 3, label: HOME_SERVICES.items[5], style: { left: '26%', top: '72%' } },
    { id: 4, label: HOME_SERVICES.items[6], style: { right: '30%', top: '72%', left: 'auto' }, underImage: true },
    { id: 5, label: HOME_SERVICES.items[4], style: { right: '16%', top: '62%', left: 'auto' } },
    { id: 6, label: HOME_SERVICES.items[1], style: { right: '22%', top: '30%', left: 'auto' }, underImage: true },
    { id: 7, label: HOME_SERVICES.items[0], style: { left: '48%', top: '20%' } },
  ]

  return (
    <motion.section className="block4" aria-label="Avenir заботится обо всём" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: '-50px' }}>
      <div className="block4__ellipse" aria-hidden="true" />
      <p className="block4__bg-text" aria-hidden="true">
        {HOME_SERVICES.title.slice(0, visibleLength)}
        {visibleLength < HOME_SERVICES.title.length && <span className="block4__bg-text-cursor">|</span>}
      </p>
      <div className="block4__center-img-wrap">
        <Image src={legacyAsset('telegram-cloud-document-2-5318850996439387666 1.png')} alt="" className="block4__center-img" width={720} height={720} />
      </div>
      {[true, false].map((under) => (
        <div key={String(under)} className={`block4__buttons block4__buttons--${under ? 'under' : 'over'}`} aria-label="Услуги">
          {buttons.filter((button) => Boolean(button.underImage) === under).map(({ id, label, style }) => (
            <a key={id} href="#request" className={`block4__btn${id === 4 ? ' block4__btn--migration' : ''}${id === 7 ? ' block4__btn--centered' : ''}`} style={style}>
              <span className="block4__btn-text">{label}</span>
              <Image src={legacyAsset('Frame 1321315585.png')} alt="" className="block4__btn-icon" width={28} height={28} />
            </a>
          ))}
        </div>
      ))}
    </motion.section>
  )
}

export function Block5() {
  const logos = [
    ['62a74dfe223343fbc2207d02 1.png', 'React', 'react'],
    ['icons/Nextjs-logo 1.svg', 'Next.js', 'next'],
    ['icons/VK_Mini_Apps_2021 1.svg', 'VK Mini Apps', 'vk'],
    ['icons/lockup_angular 1.svg', 'Angular', 'angular'],
    ['icons/vuejs-ar21 1.svg', 'Vue.js', 'vue'],
    ['icons/python-logo-generic 1.svg', 'Python', 'python'],
    ['icons/nodejsDark 1.svg', 'Node.js', 'node'],
    ['icons/php-logo 1.svg', 'PHP', 'php'],
    ['icons/java-wordmark 1.svg', 'Java', 'java'],
    ['icons/go-logo-white 1.svg', 'Go', 'go'],
  ] as const

  return (
    <motion.section className="block5" aria-label="Технологический стек" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: '-40px' }}>
      <div className="block5__inner">
        <h2 className="block5__title">Технологический стек</h2>
        <div className="block5__logos">
          {logos.map(([src, alt, mod]) => (
            <div key={alt} className={`block5__logo-wrap block5__logo-wrap--${mod}`}>
              <Image src={legacyAsset(src)} alt={alt} className="block5__logo" width={150} height={90} unoptimized={src.endsWith('.svg')} />
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export function Block7() {
  return (
    <motion.section id="works" className="block7" aria-label="Наши работы" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }}>
      <div className="block7__inner">
        <header className="block7__header">
          <h2 className="block7__title">Наши кейсы</h2>
          <Link href="/cases" className="block7__btn">Посмотреть все кейсы</Link>
        </header>
        <OfferCarousel offers={CASE_CAROUSEL_OFFERS} />
      </div>
    </motion.section>
  )
}

export function Block8() {
  const cards = [...HOME_ADVANTAGES.cards, ...HOME_ADVANTAGES.cards]
  return (
    <motion.section id="why-us" className="block8" aria-label="Почему мы?" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }}>
      <div className="block8__inner">
        <h2 className="block8__title">{HOME_ADVANTAGES.title}</h2>
        <div className="block8__carousel" aria-label="Карточки преимуществ">
          <div className="block8__track">
            {cards.map((card, index) => {
              const stackStyle: CssVars = {
                  '--block8-stack-font-size': card.stackFontSize,
                  '--block8-stack-font-size-tablet': card.stackFontSizeTablet,
                  '--block8-stack-font-size-mobile': card.stackFontSizeMobile,
              }

              return (
                <div
                  key={`${card.badge}-${index}`}
                  className={`block8__card block8__card--${card.variant}`}
                  style={stackStyle}
              >
                <div className="block8__card-badge"><span className="block8__card-badge-text">{card.badge}</span></div>
                {card.emphasis ? <div className="block8__card-big"><span>{card.emphasis[0]}</span><span className="block8__card-big-space"> </span><span className="block8__card-big-accent">{card.emphasis[1]}<br /></span><span>{card.emphasis[2]}</span></div> : null}
                {card.description ? <div className="block8__card-stack">{card.description}</div> : null}
                {card.number ? <div className="block8__card-number">{card.number}{card.suffix ? <span className="block8__card-number-suffix">{card.suffix}</span> : null}</div> : null}
                {card.lines ? <div className="block8__card-stack block8__card-stack--lines">{card.lines.map((line) => <span key={line}>{line}<br /></span>)}</div> : null}
              </div>
              )
            })}
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export function Block10() {
  return (
    <motion.section id="reviews" className="block10" aria-label="Отзывы клиентов" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: '-50px' }}>
      <div className="block10__inner">
        <h2 className="block10__title">{HOME_REVIEWS.title}</h2>
        <div className="block10__row block10__row_desktop">
          {HOME_REVIEWS.items.map((review, index) => <ReviewCard key={review.name} review={review} reversed={index % 2 === 1} />)}
        </div>
        <div className="block10__row block10__row_mobile">
          {HOME_REVIEWS.items.map((review) => <ReviewCard key={review.name} review={review} compact />)}
        </div>
      </div>
    </motion.section>
  )
}

function ReviewCard({ review, compact = false, reversed = false }: { review: (typeof HOME_REVIEWS.items)[number]; compact?: boolean; reversed?: boolean }) {
  const profile = (
    <div className="block10__profile">
      <Image src={review.photo} alt="" className="block10__profile-photo" width={72} height={72} />
      <div className="block10__profile-text">
        <p className="block10__profile-name">{review.name}</p>
        <p className="block10__profile-role">{review.role}</p>
      </div>
    </div>
  )
  const quote = (
    <div className="block10__quote">
      <span className="block10__quote-icon" aria-hidden>“</span>
      <p className="block10__quote-text">{review.quote}</p>
    </div>
  )

  return (
    <article className={`block10__card${compact ? ' block10__card_compact' : ''}${reversed ? ' block10__card--reversed' : ''}`}>
      {reversed ? quote : profile}
      {reversed ? profile : quote}
    </article>
  )
}

export function Block11() {
  const [showThankYou, setShowThankYou] = useState(false)

  useEffect(() => {
    if (!showThankYou) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [showThankYou])

  return (
    <motion.section id="request" className="block11" aria-label="Обсудить проект" initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}>
      <div id="request-form" className="block11__frame">
        <Image src={legacyAsset('Frame 1321315602.png')} alt="" className="block11__bg" width={1400} height={900} aria-hidden />
        <div className="block11__inner">
          <div className="block11__left">
            <h2 className="block11__title">{HOME_REQUEST.title}</h2>
            <p className="block11__subtitle">{HOME_REQUEST.subtitle}</p>
            <ul className="block11__benefits" aria-label="Что будет после заявки">
              {HOME_REQUEST.benefits.map((benefit) => (
                <li key={benefit} className="block11__benefit">
                  <span className="block11__benefit-icon" aria-hidden />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <RequestForm
            formIdPrefix="block11"
            sourceLabel="Заявка с главной"
            projectDirectionOptions={HOME_REQUEST.categories}
            submitLabel="Получить оценку проекта"
            className="block11__form"
            classPrefix="block11"
            onSuccess={() => setShowThankYou(true)}
          />
          <AnimatePresence>
            {showThankYou && (
              <motion.div className="block11__thank-you-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowThankYou(false)} role="dialog" aria-modal="true" aria-labelledby="block11-thank-you-title">
                <motion.div className="block11__thank-you" initial={{ opacity: 0, scale: 0.96, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98, y: 8 }} onClick={(event) => event.stopPropagation()} data-goal="lead" id="thank-you-lead">
                  <button type="button" className="block11__thank-you-close" onClick={() => setShowThankYou(false)} aria-label="Закрыть" />
                  <h2 id="block11-thank-you-title" className="block11__thank-you-title">{HOME_REQUEST.successTitle}</h2>
                  {HOME_REQUEST.successText.map((text) => <p key={text} className="block11__thank-you-text">{text}</p>)}
                  <h3 className="block11__thank-you-subtitle">Почему выбирают нас:</h3>
                  <ul className="block11__thank-you-list">
                    {HOME_REQUEST.successBenefits.map((text) => <li key={text} className="block11__thank-you-item"><span className="block11__thank-you-icon" aria-hidden />{text}</li>)}
                  </ul>
                  <p className="block11__thank-you-closing">{HOME_REQUEST.successClosing}</p>
                  <div className="block11__thank-you-actions">
                    <button type="button" className="block11__thank-you-btn block11__thank-you-btn--primary" onClick={() => setShowThankYou(false)}>Вернуться на сайт</button>
                    <Link href="/cases" className="block11__thank-you-btn block11__thank-you-btn--secondary" onClick={() => setShowThankYou(false)}>Смотреть кейсы</Link>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  )
}

