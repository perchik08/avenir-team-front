import type { Metadata } from 'next'
import { ServicePage } from '@/features/services/ServicePage'
import { SERVICES } from '@/features/services/content'

export const metadata: Metadata = {
  title: 'Мобильная разработка',
  description: 'Нативные и кроссплатформенные мобильные приложения для iOS и Android.',
  alternates: {
    canonical: '/services/mobile',
  },
}

export default function MobileServicePage() {
  return <ServicePage content={SERVICES.mobile} />
}
