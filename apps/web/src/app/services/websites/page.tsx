import type { Metadata } from 'next'
import { ServicePage } from '@/features/services/ServicePage'
import { SERVICES } from '@/features/services/content'

export const metadata: Metadata = {
  title: 'Сайты',
  description: 'Лендинги, корпоративные сайты, интернет-магазины и веб-сервисы от Avenir Team.',
  alternates: {
    canonical: '/services/websites',
  },
}

export default function WebsitesServicePage() {
  return <ServicePage content={SERVICES.websites} />
}
