import { legacyAsset } from '@/features/shared/assets'

export type TeamMember = {
  id: number
  slug: string
  name: string
  role: string
  bio: string
  avatar: string | null
  links: Array<{ label: string; href: string }>
  portfolio: {
    about: string
    education: Array<{ title: string; institution: string; year: string }>
    achievements: Array<{ title: string; institution: string; year: string; type: 'certificate' | 'diploma' | 'work'; image: string | null }>
    video: string | null
  }
}

export const TEAM_HERO_IMAGE = legacyAsset('teams/IMG_3070.jpg')

export const TEAM: TeamMember[] = [
  {
    id: 1,
    slug: '1',
    name: 'Головачев Иван',
    role: 'CEO / Tech Lead',
    bio: 'Лидер и основатель Авенир. Победитель премии «Хакатоны России», Logus Nova, хакатонов по Туризму и Строительству.',
    avatar: null,
    links: [{ label: 'Telegram', href: 'https://t.me/skoro0977' }],
    portfolio: {
      about:
        'Студент КубГУ. Лидер и основатель команды Авенир, руководитель проектов и победитель всероссийских хакатонов.',
      education: [{ title: 'Бакалавриат, Инноватика', institution: 'КубГУ, Экономический факультет', year: '2021–2026' }],
      achievements: [
        { title: 'Победитель премии «Хакатоны России»', institution: 'Москва', year: '2025', type: 'certificate', image: legacyAsset('teams/ivan/photo_2025-07-04_21-05-14.jpg') },
        { title: '1 место — Хакатон ВЕСНА 2025', institution: 'Ростов-на-Дону', year: '2025', type: 'certificate', image: legacyAsset('teams/ivan/screenshot_4.png') },
        { title: 'Грант Росмолодёжи 800 000 ₽', institution: 'Россия', year: '2024', type: 'certificate', image: legacyAsset('teams/ivan/golovachev.png') },
      ],
      video: null,
    },
  },
  {
    id: 2,
    slug: '2',
    name: 'Демидов Даниил',
    role: 'Маркетолог',
    bio: 'Работает с упаковкой продуктов, коммуникациями и продвижением цифровых сервисов.',
    avatar: null,
    links: [{ label: 'Telegram', href: '#' }],
    portfolio: {
      about: 'Помогает команде формулировать ценность продуктов, готовить коммуникации и выстраивать понятный путь клиента.',
      education: [{ title: 'Маркетинг цифровых продуктов', institution: 'Практика Avenir', year: '2024–2025' }],
      achievements: [{ title: 'Запуск коммуникаций для проектных команд', institution: 'Avenir', year: '2025', type: 'work', image: null }],
      video: null,
    },
  },
  {
    id: 3,
    slug: '3',
    name: 'Гринев Кирилл',
    role: 'CTO, Backend & AI Architect',
    bio: 'Технический директор и ведущий инженер Авенир. Проектирует архитектуру сложных систем, API и LLM-решений.',
    avatar: legacyAsset('teams/kirill/ava.jpg'),
    links: [
      { label: 'Telegram', href: 'https://t.me/taurus_umbra' },
      { label: 'Email', href: 'mailto:devrel500@gmail.com' },
    ],
    portfolio: {
      about:
        'Python-разработчик с 5+ лет опыта в бэкенде и системной интеграции. Работает с FastAPI, LLM/RAG, Kafka, PostgreSQL, Docker и Kubernetes.',
      education: [
        { title: 'Магистратура, Искусственный интеллект', institution: 'НИУ ИТМО', year: '2025–2027' },
        { title: 'Бакалавр, Фундаментальная информатика и ИТ', institution: 'КубГУ', year: '2025' },
      ],
      achievements: [
        { title: 'GraphRAG-платформа для интеллектуального поиска', institution: 'Арксинус', year: '2024–2026', type: 'work', image: null },
        { title: 'Высоконагруженное приложение для аукционов', institution: 'Вин Солюшенс', year: '2022–2024', type: 'work', image: null },
      ],
      video: null,
    },
  },
  {
    id: 4,
    slug: '4',
    name: 'Головачева Анастасия',
    role: 'Mobile, Frontend Developer',
    bio: 'Разработчик, участница хакатонов и конкурсов. Победитель премии «Хакатоны России», МЕГАшколы ИТМО, Logus Nova.',
    avatar: legacyAsset('teams/nasty/ava.jpeg'),
    links: [{ label: 'Telegram', href: '#' }],
    portfolio: {
      about:
        'Студентка КубГУ, участница и победительница всероссийских хакатонов по туризму, строительству и финтеху.',
      education: [{ title: 'Бакалавриат, Инноватика', institution: 'КубГУ', year: '2021–2025' }],
      achievements: [
        { title: 'Победитель премии «Хакатоны России»', institution: 'Москва', year: '2025', type: 'certificate', image: legacyAsset('teams/nasty/photo_2025-07-04_21-05-14.jpg') },
        { title: 'Победитель МЕГАшколы ИТМО по треку ИИ', institution: 'Онлайн', year: '2025', type: 'certificate', image: legacyAsset('teams/nasty/megashkola256_part271_250212_175756.jpg') },
        { title: '1 место — Чемпионат проектов Logus Nova', institution: 'Москва', year: '2024', type: 'certificate', image: legacyAsset('teams/nasty/img_20241207_141612_932.jpg') },
      ],
      video: null,
    },
  },
]

export function getTeamMemberBySlug(slug: string) {
  return TEAM.find((member) => member.slug === slug || String(member.id) === slug)
}
