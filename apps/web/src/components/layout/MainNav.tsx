import { HeaderActiveNav, type NavItem } from './HeaderActiveNav'

export const NAV_ITEMS: NavItem[] = [
  { label: 'О нас', href: '/#about' },
  { label: 'Преимущества', href: '/#advantages' },
  { label: 'Кейсы', href: '/cases' },
  { label: 'Блог', href: '/blog' },
  { label: 'Команда', href: '/team' },
  { label: 'Контакты', href: '/#contacts' },
]

export function MainNav() {
  return (
    <nav aria-label="Основное меню" className="main-nav">
      <HeaderActiveNav items={NAV_ITEMS} />
    </nav>
  )
}
