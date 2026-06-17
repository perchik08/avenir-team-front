import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/ui/Container'

const companyLinks = [
  { label: 'О нас', href: '/#about' },
  { label: 'Преимущества', href: '/#advantages' },
  { label: 'Кейсы', href: 'https://avenir-team.ru/cases' },
  { label: 'Блог', href: 'https://avenir-team.ru/blog' },
  { label: 'Команда', href: 'https://avenir-team.ru/blog' },
]

const serviceLinks = [
  { label: 'Заказная разработка', href: '/services/commercial' },
  { label: 'Веб-разработка', href: '/services/websites' },
  { label: 'Мобильная разработка', href: '/services/mobile' },
  { label: 'VK Mini Apps', href: '/services/vk-mini-apps' },
  { label: 'Поддержка продукта', href: '/#request-form' },
]

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contacts">
      <Container className="site-footer__inner" size="wide">
        <div className="site-footer__brand">
          <Link className="site-footer__logo" href="/" aria-label="Авенир — на главную">
            <Image alt="Авенир" height={22} src="/icons/Logo.svg" width={175} />
          </Link>
          <p>Запускаем цифровые продукты и остаёмся рядом после релиза.</p>
          <address className="site-footer__contacts">
            <a href="mailto:info@avenir-team.ru">info@avenir-team.ru</a>
            <a href="https://t.me/perchikd" target="_blank" rel="noopener noreferrer">Telegram</a>
            <a href="tel:+79890917290">+7 989 091 7290</a>
          </address>
        </div>
        <div className="site-footer__nav">
          <div>
            <h2>Компания</h2>
            <ul>
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Услуги</h2>
            <ul>
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="site-footer__legal">
          <p>Индивидуальный предприниматель</p>
          <p>Головачев И. С.</p>
          <p>ИНН 030403024370</p>
          <p>© 2025 Avenir, студия разработки информационных технологий</p>
          <div className="site-footer__legal-links">
            <Link href="/terms">Пользовательское соглашение</Link>
            <Link href="/privacy">Политика обработки персональных данных</Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}
