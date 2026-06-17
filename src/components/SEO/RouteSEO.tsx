import React from 'react';
import { useLocation } from 'react-router-dom';
import SEO from './SEO';
import { getSEOForPath } from '../../config/seo';

export default function RouteSEO() {
  const location = useLocation();
  const { title, description, path } = getSEOForPath(location.pathname);
  const isDefaultTitle = title === 'Авенир — Заказная разработка под ваш бизнес';
  return (
    <SEO
      title={isDefaultTitle ? undefined : title}
      description={description}
      path={path}
    />
  );
}
