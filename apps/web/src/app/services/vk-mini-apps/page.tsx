import type { Metadata } from 'next'
import { ServicePage } from '@/features/services/ServicePage'
import { SERVICES } from '@/features/services/content'

export const metadata: Metadata = {
  title: 'VK Mini Apps',
  description: 'Мини-приложения ВКонтакте для промо, сервисов, игр и бизнес-сценариев.',
  alternates: {
    canonical: '/services/vk-mini-apps',
  },
}

export default function VkMiniAppsServicePage() {
  return <ServicePage content={SERVICES.vkMiniApps} />
}
