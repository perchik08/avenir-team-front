import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Block13.css'

import logoIcon from '../../assets/Rectangle 7.png'
import logoText from '../../assets/avenir team.png'
import iconLetter from '../../assets/solar_letter-linear.png'
import iconPhone from '../../assets/solar_phone-linear.png'
import { HOME_FOOTER } from '../../data/homeLanding'

const COMPANY_LINKS = HOME_FOOTER.companyLinks
const SERVICES_LINKS = HOME_FOOTER.serviceLinks

export default function Block13() {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.includes('@')) return
    // TODO: submit
  }

  return (
    <footer id="contacts" className="block13" role="contentinfo">
      <div className="block13__container">
        <div className="block13__footer1">
          <div className="block13__footer1-inner">
            <div className="block13__grid">
              <div className="block13__logo">
                <img src={logoIcon} alt="" className="block13__logo-icon" />
                <img src={logoText} alt="Avenir" className="block13__logo-text" />
              </div>
              <p className="block13__tagline">{HOME_FOOTER.tagline}</p>
              <form className="block13__email-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  className="block13__email-input"
                  placeholder={HOME_FOOTER.subscriptionPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="block13__email-btn">
                  {HOME_FOOTER.subscriptionButton}
                </button>
              </form>
              <div className="block13__contacts">
                <a href={`mailto:${HOME_FOOTER.email}`} className="block13__contact">
                  <img src={iconLetter} alt="" className="block13__contact-icon" />
                  {HOME_FOOTER.email}
                </a>
                <a href="tel:+79890917290" className="block13__contact">
                  <img src={iconPhone} alt="" className="block13__contact-icon" />
                  {HOME_FOOTER.phone}
                </a>
              </div>
            </div>
            <div className="block13__vline" aria-hidden />
            <nav className="block13__nav">
              <div className="block13__nav-col">
                <span className="block13__nav-title">Company</span>
                <div className="block13__nav-links">
                  {COMPANY_LINKS.map(({ label, href }) => (
                    <a key={href} href={href} className="block13__nav-link">
                      {label}
                    </a>
                  ))}
                </div>
              </div>
              <div className="block13__nav-col">
                <span className="block13__nav-title">Services</span>
                <div className="block13__nav-links">
                  {SERVICES_LINKS.map(({ label, href, type }) => (
                    type === 'route' ? (
                      <Link key={href} to={href} className="block13__nav-link">
                        {label}
                      </Link>
                    ) : (
                      <a key={href} href={href} className="block13__nav-link">
                        {label}
                      </a>
                    )
                  ))}
                </div>
              </div>
            </nav>
          </div>
        </div>

        <div className="block13__hline" aria-hidden />

        <div className="block13__footer2">
          <div className="block13__footer2-left">
            <p className="block13__footer2-line">{HOME_FOOTER.legal.entrepreneur}</p>
            <p className="block13__footer2-line">{HOME_FOOTER.legal.tax}</p>
            <p className="block13__footer2-line">{HOME_FOOTER.legal.copyright}</p>
          </div>
          <Link to="/terms" className="block13__footer2-center">Пользовательское соглашение</Link>
          <Link to="/privacy" className="block13__footer2-right">
            Политика в отношении обработки персональных данных
          </Link>
        </div>
      </div>

      <p className="block13__watermark" aria-hidden>Avenir</p>
    </footer>
  )
}
