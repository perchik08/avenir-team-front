export const ROUTE_SEO: Record<
  string,
  { title: string; description: string }
> = {
  '/': {
    title: 'Авенир — Заказная разработка под ваш бизнес',
    description:
      'Заказная разработка под ваш бизнес: сайты, мобильные приложения, VK Mini Apps, коммерческая разработка. Команда с опытом 4+ лет и 30+ проектов.',
  },
  '/projects': {
    title: 'Проекты',
    description: 'Портфолио проектов Авенир: веб-сайты, мобильные приложения, VK Mini Apps и коммерческая разработка.',
  },
  '/team': {
    title: 'Команда',
    description: 'Команда Авенир: специалисты по разработке сайтов, мобильных приложений и цифровых продуктов.',
  },
  '/about': {
    title: 'О компании',
    description: 'О компании Авенир: наш путь, миссия, ценности и направления работы.',
  },
  '/services/commercial': {
    title: 'Коммерческая разработка',
    description: 'Коммерческая разработка под ваш бизнес: аутсорс-команда, MVP и масштабирование продукта.',
  },
  '/services/websites': {
    title: 'Разработка сайтов',
    description: 'Разработка сайтов: лендинги, корпоративные сайты, веб-приложения под ключ.',
  },
  '/services/mobile': {
    title: 'Мобильная разработка',
    description: 'Мобильная разработка iOS и Android: нативные и кроссплатформенные приложения.',
  },
  '/services/vk-mini-apps': {
    title: 'VK Mini Apps',
    description: 'Разработка мини-приложений ВКонтакте: розыгрыши, сервисы и интерактивы для сообществ.',
  },
  '/terms': {
    title: 'Пользовательское соглашение',
    description: 'Пользовательское соглашение сайта Авенир.',
  },
  '/privacy': {
    title: 'Политика в отношении обработки персональных данных',
    description: 'Политика в отношении обработки персональных данных Avenir Team.',
  },
};

export function getSEOForPath(pathname: string): {
  title: string;
  description: string;
  path: string;
} {
  const path = pathname || '/';
  const exact = ROUTE_SEO[path];
  if (exact) {
    return { ...exact, path };
  }
  if (path.startsWith('/projects/')) {
    return {
      title: 'Проект',
      description: 'Описание проекта Авенир.',
      path,
    };
  }
  if (path.startsWith('/team/')) {
    return {
      title: 'Сотрудник',
      description: 'Портфолио сотрудника Авенир.',
      path,
    };
  }
  const fallback = ROUTE_SEO['/'];
  return { ...fallback, path };
}
