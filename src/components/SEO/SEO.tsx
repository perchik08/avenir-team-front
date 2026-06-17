import { useEffect } from 'react';

const SITE_URL = process.env.REACT_APP_SITE_URL || 'https://avenir-team.ru';

export interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  noindex?: boolean;
}

const DEFAULT_TITLE = 'Авенир — Заказная разработка под ваш бизнес';
const DEFAULT_DESCRIPTION =
  'Авенир — заказная разработка под ваш бизнес: сайты, мобильные приложения, VK Mini Apps, коммерческая разработка. Команда с опытом 4+ лет и 30+ проектов.';

function setMeta(name: string, content: string, isProperty = false) {
  const attr = isProperty ? 'property' : 'name';
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function SEO({ title, description, path = '', noindex = false }: SEOProps) {
  const fullTitle = title ? `${title} — Авенир` : DEFAULT_TITLE;
  const fullDescription = description || DEFAULT_DESCRIPTION;
  const canonicalUrl = path ? `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}` : SITE_URL + '/';

  useEffect(() => {
    document.title = fullTitle;

    setMeta('description', fullDescription);
    setMeta('robots', noindex ? 'noindex, nofollow' : 'index, follow');

    const linkCanonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (linkCanonical) linkCanonical.href = canonicalUrl;
    else {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = canonicalUrl;
      document.head.appendChild(link);
    }

    setMeta('og:title', fullTitle, true);
    setMeta('og:description', fullDescription, true);
    setMeta('og:url', canonicalUrl, true);
    setMeta('twitter:title', fullTitle);
    setMeta('twitter:description', fullDescription);
  }, [fullTitle, fullDescription, canonicalUrl, noindex]);

  return null;
}

export default SEO;
