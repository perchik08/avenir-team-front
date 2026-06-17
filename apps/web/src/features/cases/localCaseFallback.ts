import { FALLBACK_CASE_COVER, IMAGE_SIZES } from '@/lib/media'
import type { CaseDetail } from '@/types/case'

import type { CasesPageCase } from './caseTypes'

export const localCaseFallback: CasesPageCase[] = [
  {
    title: 'Sales Automation B2B',
    slug: 'sales-automation-b2b',
    description: 'CRM-процессы, заявочный контур и прозрачная воронка продаж для B2B-команды.',
    coverImage: {
      url: FALLBACK_CASE_COVER,
      alt: 'Абстрактная обложка кейса Sales Automation B2B',
      width: IMAGE_SIZES.caseCard.width,
      height: IMAGE_SIZES.caseCard.height,
    },
    tags: [
      { title: 'CRM', slug: 'crm', scope: 'case' },
      { title: 'Автоматизация', slug: 'automation', scope: 'case' },
    ],
    clientName: 'B2B Solutions',
    industry: 'Продажи',
    projectType: 'Web platform',
    date: '2026-01-15',
    isFeatured: true,
    legacyProjectId: 1,
  },
  {
    title: 'Logistics Dashboard',
    slug: 'logistics-dashboard',
    description: 'Операционный дашборд для контроля поставок, SLA и загрузки региональных складов.',
    coverImage: {
      url: FALLBACK_CASE_COVER,
      alt: 'Абстрактная обложка кейса Logistics Dashboard',
      width: IMAGE_SIZES.caseCard.width,
      height: IMAGE_SIZES.caseCard.height,
    },
    tags: [
      { title: 'BI', slug: 'bi', scope: 'case' },
      { title: 'Логистика', slug: 'logistics', scope: 'case' },
    ],
    clientName: 'North Route',
    industry: 'Логистика',
    projectType: 'Dashboard',
    date: '2025-12-08',
    isFeatured: false,
    legacyProjectId: 2,
  },
  {
    title: 'Finance Analytics',
    slug: 'finance-analytics',
    description: 'Финансовая аналитика, сценарное планирование и отчётность для управленческой команды.',
    coverImage: {
      url: FALLBACK_CASE_COVER,
      alt: 'Абстрактная обложка кейса Finance Analytics',
      width: IMAGE_SIZES.caseCard.width,
      height: IMAGE_SIZES.caseCard.height,
    },
    tags: [
      { title: 'BI', slug: 'bi', scope: 'case' },
      { title: 'Финансы', slug: 'finance', scope: 'case' },
    ],
    clientName: 'FinCore',
    industry: 'Финансы',
    projectType: 'Analytics',
    date: '2025-11-21',
    isFeatured: false,
    legacyProjectId: 3,
  },
]

export const localCaseDetailFallback: CaseDetail[] = localCaseFallback.map((item) => ({
  ...item,
  content: [
    {
      type: 'paragraph',
      children: [
        {
          text: `${item.title} — демонстрационный кейс Avenir Team для локальной проверки страницы без запущенного Strapi.`,
        },
      ],
    },
    {
      type: 'heading',
      level: 2,
      children: [{ text: 'Задача' }],
    },
    {
      type: 'paragraph',
      children: [
        {
          text: 'Собрать понятный цифровой продукт, который помогает команде быстрее принимать решения и видеть статус процессов.',
        },
      ],
    },
    {
      type: 'heading',
      level: 2,
      children: [{ text: 'Решение' }],
    },
    {
      type: 'list',
      format: 'unordered',
      children: [
        { type: 'list-item', children: [{ text: 'Спроектировали сценарии и структуру данных.' }] },
        { type: 'list-item', children: [{ text: 'Собрали интерфейс для регулярной работы команды.' }] },
        { type: 'list-item', children: [{ text: 'Подготовили основу для дальнейшей CMS-интеграции.' }] },
      ],
    },
  ],
  links: [
    {
      label: 'Вернуться к списку кейсов',
      url: '/cases',
      isExternal: false,
    },
  ],
  gallery: [
    {
      url: FALLBACK_CASE_COVER,
      alt: `${item.title}: fallback gallery image`,
      width: IMAGE_SIZES.caseCard.width,
      height: IMAGE_SIZES.caseCard.height,
    },
  ],
  seo: {
    metaTitle: `${item.title} — кейс Avenir Team`,
    metaDescription: item.description,
    ogImageUrl: item.coverImage.url,
    ogImageAlt: item.coverImage.alt,
    noindex: false,
  },
}))

export function getLocalCaseDetailFallbackBySlug(slug: string): CaseDetail | null {
  return localCaseDetailFallback.find((item) => item.slug === slug) ?? null
}
