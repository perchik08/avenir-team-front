import { useRef, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './TeamMemberCard.css'

function getInitials(name) {
  return name
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export default function TeamMemberCard({ member, index = 0, staggerOnScroll = false }) {
  const ref = useRef(null)
  const navigate = useNavigate()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const delayMs = staggerOnScroll ? Math.min(index * 70, 500) : (index % 3) * 120

  return (
    <article
      ref={ref}
      role="button"
      tabIndex={0}
      onClick={() => navigate(`/team/${member.id}`)}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/team/${member.id}`)}
      className={`team-card team-card_animated team-card_link ${visible ? 'team-card_visible' : ''}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      <div className="team-card__avatar">
        {member.avatar ? (
          <img src={member.avatar} alt="" className="team-card__avatar-img" />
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
        {member.links?.length > 0 && (
          <div className="team-card__links" onClick={(e) => e.stopPropagation()}>
            {member.links.map((link, i) => (
              <a
                key={i}
                href={link.href}
                className="team-card__link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
