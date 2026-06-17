import type { Metadata } from 'next'
import { HomeLanding } from '@/features/home/HomeLanding'

export const metadata: Metadata = {
  title: 'Заказная разработка под ваш бизнес',
  description:
    'Avenir Team создаёт сайты, мобильные приложения, VK Mini Apps и коммерческое ПО под задачи бизнеса.',
  alternates: {
    canonical: '/',
  },
}

export default function HomePage() {
  return <HomeLanding />
}
