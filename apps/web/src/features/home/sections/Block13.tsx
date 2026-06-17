/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { Mail, Phone, Send } from 'lucide-react'
import { HOME_FOOTER } from '@/features/home/content'
import { legacyAsset } from '@/features/shared/assets'

const BRAND_WORD = 'AVENIR'

export function Block13() {
  return (
    <footer id="contacts" className="block13" role="contentinfo">
      <div className="block13__container">
        <div className="block13__footer1">
          <div className="block13__footer1-inner">
            <div className="block13__brand">
              <div className="block13__logo">
                <img src={legacyAsset('Rectangle 7.png')} alt="" className="block13__logo-icon" />
                <img src={legacyAsset('avenir team.png')} alt="avenir team" className="block13__logo-text" />
              </div>
              <p className="block13__tagline">{HOME_FOOTER.tagline}</p>
              <div className="block13__contacts">
                <a href={`mailto:${HOME_FOOTER.email}`} className="block13__contact">
                  <Mail className="block13__contact-icon" aria-hidden />
                  <span>{HOME_FOOTER.email}</span>
                </a>
                <a href={HOME_FOOTER.telegram.href} className="block13__contact" target="_blank" rel="noopener noreferrer">
                  <Send className="block13__contact-icon" aria-hidden />
                  <span>{HOME_FOOTER.telegram.label}</span>
                </a>
                <a href="tel:+79890917290" className="block13__contact">
                  <Phone className="block13__contact-icon" aria-hidden />
                  <span>{HOME_FOOTER.phone}</span>
                </a>
              </div>
            </div>
            <nav className="block13__nav" aria-label="Навигация в футере">
              <div className="block13__nav-col">
                <span className="block13__nav-title">Разделы</span>
                <div className="block13__nav-links">
                  {HOME_FOOTER.companyLinks.map(({ label, href }) => (
                    <a key={href} href={href} className="block13__nav-link">
                      {label}
                    </a>
                  ))}
                </div>
              </div>
              <div className="block13__nav-col">
                <span className="block13__nav-title">Услуги</span>
                <div className="block13__nav-links">
                  {HOME_FOOTER.serviceLinks.map(({ label, href }) => (
                    <a key={label} href={href} className="block13__nav-link">
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </nav>
          </div>
        </div>

        <div className="block13__hline" aria-hidden />

        <div className="block13__footer2">
          <div className="block13__footer2-left">
            <p className="block13__footer2-line">{HOME_FOOTER.legal.entrepreneurLabel}</p>
            <p className="block13__footer2-line">{HOME_FOOTER.legal.entrepreneurName}</p>
            <p className="block13__footer2-line">{HOME_FOOTER.legal.tax}</p>
            <p className="block13__footer2-line">{HOME_FOOTER.legal.copyright}</p>
          </div>
          <div className="block13__legal-links" aria-label="Юридическая информация">
            {HOME_FOOTER.legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="block13__footer2-link">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <p className="block13__watermark" aria-hidden="true">
        {BRAND_WORD.split('').map((letter, index) => (
          <span key={`${letter}-${index}`} className="block13__watermark-letter" style={{ animationDelay: `${index * 0.14}s` }}>
            {letter}
          </span>
        ))}
      </p>
    </footer>
  )
}
