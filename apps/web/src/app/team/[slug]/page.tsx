import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { TEAM, getTeamMemberBySlug } from '@/features/team/team.static'

type TeamMemberPageProps = {
  params: Promise<{ slug: string }>
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function generateStaticParams() {
  return TEAM.map((member) => ({ slug: member.slug }))
}

export async function generateMetadata({ params }: TeamMemberPageProps): Promise<Metadata> {
  const { slug } = await params
  const member = getTeamMemberBySlug(slug)

  if (!member) {
    return { title: 'Участник не найден' }
  }

  return {
    title: `${member.name} — ${member.role}`,
    description: `Портфолио ${member.name}, ${member.role} в Avenir Team.`,
    alternates: {
      canonical: `/team/${member.slug}`,
    },
  }
}

export default async function TeamMemberPage({ params }: TeamMemberPageProps) {
  const { slug } = await params
  const member = getTeamMemberBySlug(slug)

  if (!member) notFound()

  return (
    <main className="page-portfolio">
      <div className="page-portfolio__inner">
        <Link href="/team" className="page-portfolio__back">← Назад к команде</Link>

        <header className="page-portfolio__hero">
          <div className="page-portfolio__avatar">
            {member.avatar ? (
              <Image src={member.avatar} alt="" className="page-portfolio__avatar-img" width={240} height={240} />
            ) : (
              <div className="page-portfolio__avatar-placeholder">
                <span className="page-portfolio__avatar-initials">{getInitials(member.name)}</span>
              </div>
            )}
          </div>
          <h1 className="page-portfolio__name">{member.name}</h1>
          <p className="page-portfolio__role">{member.role}</p>
        </header>

        {member.links.length > 0 && (
          <section className="page-portfolio__section">
            <h2 className="page-portfolio__section-title">Ссылки</h2>
            <div className="page-portfolio__links">
              {member.links.map((link) => (
                <a key={link.label} href={link.href} className="page-portfolio__link" target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </section>
        )}

        <section className="page-portfolio__section">
          <h2 className="page-portfolio__section-title">О себе</h2>
          <p className="page-portfolio__about">{member.portfolio.about}</p>
        </section>

        <section className="page-portfolio__section">
          <h2 className="page-portfolio__section-title">Образование</h2>
          <ul className="page-portfolio__education">
            {member.portfolio.education.map((item) => (
              <li key={`${item.title}-${item.year}`} className="page-portfolio__education-item">
                <span className="page-portfolio__education-title">{item.title}</span>
                <span className="page-portfolio__education-meta">{item.institution} · {item.year}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="page-portfolio__section">
          <h2 className="page-portfolio__section-title">Достижения</h2>
          <ul className="page-portfolio__achievements">
            {member.portfolio.achievements.map((item) => (
              <li key={`${item.title}-${item.year}`} className="page-portfolio__achievement page-portfolio__achievement_expanded">
                <div className="page-portfolio__achievement-btn">
                  <span className="page-portfolio__achievement-type">
                    {item.type === 'certificate' ? 'Сертификат' : item.type === 'work' ? 'Опыт' : 'Диплом'}
                  </span>
                  <span className="page-portfolio__achievement-title">{item.title}</span>
                  <span className="page-portfolio__achievement-meta">{item.institution} · {item.year}</span>
                </div>
                <div className="page-portfolio__achievement-preview">
                  {item.image ? (
                    <Image src={item.image} alt={item.title} className="page-portfolio__achievement-img" width={900} height={640} />
                  ) : (
                    <div className="page-portfolio__achievement-placeholder">
                      <span>Фото диплома / сертификата</span>
                      <span className="page-portfolio__achievement-placeholder-hint">Изображение будет отображаться здесь</span>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}
