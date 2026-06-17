import type { Metadata } from 'next'
import { ServicePage } from '@/features/services/ServicePage'
import { SERVICES } from '@/features/services/content'

export const metadata: Metadata = {
  title: 'Коммерческая разработка',
  description: 'Корпоративное ПО и бизнес-решения под ключ от Avenir Team.',
  alternates: {
    canonical: '/services/commercial',
  },
}

export default function CommercialServicePage() {
  return <ServicePage content={SERVICES.commercial} />
}
