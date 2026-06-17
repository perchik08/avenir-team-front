'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import type { TeamMember } from './team.static'

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function TeamMemberCard({ member, index = 0 }: { member: TeamMember; index?: number }) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <article
      ref={ref}
      className={`team-card team-card_animated team-card_link ${visible ? 'team-card_visible' : ''}`}
      style={{ transitionDelay: `${Math.min(index * 70, 500)}ms` }}
    >
      <Link href={`/team/${member.slug}`} className="team-card__click-area" aria-label={`Открыть портфолио: ${member.name}`}>
        <div className="team-card__avatar">
          {member.avatar ? (
            <Image src={member.avatar} alt="" className="team-card__avatar-img" width={220} height={220} />
          ) : (
            <div className="team-card__avatar-placeholder">
              <span className="team-card__avatar-initials">{getInitials(member.name)}</span>
            </div>
          )}
        </div>
        <div className="team-card__info">
          <h3 className="team-card__name">{member.name}</h3>
          <p className="team-card__role">{member.role}</p>
          <p className="team-card__bio">{member.bio}</p>
        </div>
      </Link>
      {member.links.length > 0 && (
        <div className="team-card__links">
          {member.links.map((link) => (
            <a key={link.label} href={link.href} className="team-card__link" target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      )}
    </article>
  )
}
