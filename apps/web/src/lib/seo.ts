const DEFAULT_SITE_URL = 'https://avenir-team.ru'

export type BreadcrumbListItem = {
  name: string
  item?: string
}

export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL).replace(/\/+$/, '')
}

export function absoluteUrl(pathOrUrl: string) {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl
  }

  const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`

  return `${getSiteUrl()}${path}`
}

export function buildBreadcrumbList(items: BreadcrumbListItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.item ? absoluteUrl(item.item) : undefined,
    })),
  }
}
