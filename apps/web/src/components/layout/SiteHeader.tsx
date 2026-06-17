import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { MainNav } from './MainNav'

export function SiteHeader() {
  return (
    <header className="site-header">
      <Container className="site-header__inner" size="wide">
        <Link className="site-header__logo" href="/" aria-label="Авенир — на главную">
          <Image
            alt="Авенир"
            className="site-header__logo-img"
            height={22}
            src="/icons/Logo.svg"
            width={175}
          />
        </Link>
        <MainNav />
        <div className="site-header__cta">
          <Button href="/#contacts">Оценить проект</Button>
        </div>
      </Container>
    </header>
  )
}
