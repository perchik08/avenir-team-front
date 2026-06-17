'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

type TeamMember = {
  id: string
  name: string
  role: string
  image: string
}

const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Имя Фамилия',
    role: 'Project Manager',
    image: '/images/team/team-placeholder-1.jpg',
  },
  {
    id: '2',
    name: 'Имя Фамилия',
    role: 'Product Designer',
    image: '/images/team/team-placeholder-2.jpg',
  },
  {
    id: '3',
    name: 'Имя Фамилия',
    role: 'Frontend Developer',
    image: '/images/team/team-placeholder-3.jpg',
  },
  {
    id: '4',
    name: 'Имя Фамилия',
    role: 'Backend Developer',
    image: '/images/team/team-placeholder-4.jpg',
  },
  {
    id: '5',
    name: 'Имя Фамилия',
    role: 'QA Engineer',
    image: '/images/team/team-placeholder-5.jpg',
  },
]

function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function AboutTeamSection() {
  const [activeMemberId, setActiveMemberId] = useState(teamMembers[0].id)

  return (
    <section className="block9__wrapper" aria-labelledby="about-team-title">
      <motion.div
        className="block9"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="block9__inner">
          <header className="block9__brand">
            <div className="block9__brand-main">
              <span className="block9__brand-mark" aria-hidden>
                <Image src="/icons/Logo.svg" alt="" width={28} height={28} />
              </span>
              <span className="block9__brand-name">avenir team</span>
            </div>
            <div className="block9__brand-line" aria-hidden />
            <h2 id="about-team-title" className="block9__brand-text">
              команда разработчиков, дизайнеров и аналитиков, создающих цифровые продукты нового стандарта качества.
            </h2>
          </header>

          <div className="block9__content">
            <div className="block9__showcase" aria-label="Команда Avenir Team">
              {teamMembers.map((member, index) => {
                const isActive = activeMemberId === member.id

                return (
                  <article
                    key={member.id}
                    className={`block9-member block9-member_${index + 1}${isActive ? ' block9-member_active' : ''}`}
                    tabIndex={0}
                    onMouseEnter={() => setActiveMemberId(member.id)}
                    onFocus={() => setActiveMemberId(member.id)}
                    onClick={() => setActiveMemberId(member.id)}
                  >
                    <div className="block9-member__visual" aria-hidden="true">
                      <span>{getInitials(member.name)}</span>
                    </div>
                    <div className="block9-member__overlay">
                      <h3 className="block9-member__name">{member.name}</h3>
                      <p className="block9-member__role">{member.role}</p>
                    </div>
                  </article>
                )
              })}
            </div>

            <aside className="block9__side">
              <div className="block9__copy">
                <p>
                  Мы собираем команды под задачи бизнеса: проектируем интерфейсы, разрабатываем сайты, веб-сервисы, мобильные приложения и внутренние IT-системы.
                  Подключаемся на разных этапах — от идеи и MVP до поддержки уже запущенного продукта.
                </p>
                <p>
                  Работаем прозрачно, фиксируем договорённости и показываем промежуточные результаты, чтобы заказчик понимал, как движется проект.
                </p>
              </div>

              <div className="block9__team-list" aria-label="Список участников команды">
                {teamMembers.map((member) => {
                  const isActive = activeMemberId === member.id

                  return (
                    <button
                      key={member.id}
                      type="button"
                      className={`block9-team-row${isActive ? ' block9-team-row_active' : ''}`}
                      onMouseEnter={() => setActiveMemberId(member.id)}
                      onFocus={() => setActiveMemberId(member.id)}
                      onClick={() => setActiveMemberId(member.id)}
                    >
                      <span className="block9-team-row__dot" aria-hidden />
                      <span>
                        <span className="block9-team-row__name">{member.name}</span>
                        <span className="block9-team-row__role">{member.role}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </aside>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
