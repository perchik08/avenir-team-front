import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { TeamMemberCard } from '@/features/team/TeamMemberCard'
import { TEAM, TEAM_HERO_IMAGE } from '@/features/team/team.static'
import { legacyAsset } from '@/features/shared/assets'

export const metadata: Metadata = {
  title: 'Команда',
  description: 'Команда Avenir Team: разработчики, архитекторы, маркетинг и продуктовые специалисты.',
  alternates: {
    canonical: '/team',
  },
}

const FLOAT_COUNT = 6
const isRight = (i: number) => i === 1 || i === 3 || i === 5

export default function TeamPage() {
  return (
    <main className="page-team">
      <div className="page-team__floats" aria-hidden>
        {Array.from({ length: FLOAT_COUNT }, (_, i) => (
          <div key={i} className={`page-team__float page-team__float_${i + 1}`}>
            <Image
              src={legacyAsset(isRight(i) ? '_ (12) (Colorized)-1.png' : '_ (12) (Colorized).png')}
              alt=""
              className="page-team__float-img"
              width={420}
              height={680}
            />
          </div>
        ))}
      </div>

      <section className="page-team__hero" aria-label="О команде">
        <div className="page-team__hero-inner">
          <div className="page-team__hero-content">
            <h1 className="page-team__title">Наша команда</h1>
            <Link href="/" className="page-team__btn page-team__btn_secondary">На главную</Link>
          </div>
          <div className="page-team__hero-photo">
            <Image src={TEAM_HERO_IMAGE} alt="Команда Avenir" className="page-team__hero-photo-img" width={1280} height={854} priority />
          </div>
          <p className="page-team__hero-text">Команда крутая — вместе создаём продукты, которыми гордимся</p>
        </div>
      </section>

      <section className="page-team__section" aria-label="Участники команды">
        <div className="page-team__inner">
          <ul className="page-team__list">
            {TEAM.map((member, i) => (
              <li key={member.id} className="page-team__item">
                <TeamMemberCard member={member} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
