import type { Metadata } from 'next'
import { SiteShell } from '@/components/layout/SiteShell'
import { CookieBanner } from '@/components/ui/cookie-banner'
import './globals.css'
import '@/styles/legacy-app.css'
import '@/styles/ported/hero.css'
import '@/styles/ported/block2.css'
import '@/styles/ported/block3.css'
import '@/styles/ported/block4.css'
import '@/styles/ported/block5.css'
import '@/styles/ported/block6.css'
import '@/styles/ported/block7.css'
import '@/styles/ported/block8.css'
import '@/styles/ported/block9.css'
import '@/styles/ported/block10.css'
import '@/styles/ported/block11.css'
import '@/styles/ported/block12.css'
import '@/styles/ported/block13.css'
import '@/styles/ported/about-page.css'
import '@/styles/ported/team-page.css'
import '@/styles/ported/team-member-card.css'
import '@/styles/ported/team-member-page.css'
import '@/styles/ported/service-page.css'
import '@/styles/ported/legal-page.css'
import '@/styles/ported/request-form.css'
import '@/styles/ported/cookie-banner.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://avenir-team.ru'),
  title: {
    default: 'Авенир — Заказная разработка под ваш бизнес',
    template: '%s — Авенир',
  },
  description:
    'Заказная разработка под ваш бизнес: сайты, мобильные приложения, VK Mini Apps, коммерческая разработка.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName: 'Авенир',
    title: 'Авенир — Заказная разработка под ваш бизнес',
    description:
      'Заказная разработка под ваш бизнес: сайты, мобильные приложения, VK Mini Apps, коммерческая разработка.',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Авенир — Заказная разработка под ваш бизнес',
    description:
      'Заказная разработка под ваш бизнес: сайты, мобильные приложения, VK Mini Apps, коммерческая разработка.',
  },
  icons: {
    icon: '/icons/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" data-scroll-behavior="smooth">
      <body>
        <SiteShell>{children}</SiteShell>
        <CookieBanner />
      </body>
    </html>
  )
}
