export const FALLBACK_CASE_COVER = '/images/fallback-case-cover.jpg'
export const FALLBACK_BLOG_COVER = '/images/fallback-blog-cover.jpg'

export const IMAGE_SIZES = {
  caseCard: { width: 640, height: 420 },
  caseDetailCover: { width: 1440, height: 720 },
  blogCard: { width: 640, height: 420 },
  blogDetailCover: { width: 1440, height: 720 },
  openGraph: { width: 1200, height: 630 },
} as const

const DEFAULT_STRAPI_URL = 'http://localhost:1337'

export function getStrapiMediaUrl(path?: string | null): string | null {
  if (!path) {
    return null
  }

  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path
  }

  const baseUrl = process.env.STRAPI_URL || DEFAULT_STRAPI_URL

  return `${baseUrl.replace(/\/$/, '')}/${path.replace(/^\/+/, '')}`
}
