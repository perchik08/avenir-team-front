import { resolve } from 'node:path'
import type { NextConfig } from 'next'

import { LEGACY_PROJECT_REDIRECTS } from './src/lib/legacyProjectRedirects'

type RemotePattern = NonNullable<NonNullable<NextConfig['images']>['remotePatterns']>[number]

const localStrapiPatterns: RemotePattern[] = [
  {
    protocol: 'http',
    hostname: 'localhost',
    port: '1337',
    pathname: '/uploads/**',
  },
  {
    protocol: 'http',
    hostname: '127.0.0.1',
    port: '1337',
    pathname: '/uploads/**',
  },
]

function remotePatternFromUrl(value: string | undefined, pathname = '/**'): RemotePattern | null {
  if (!value) {
    return null
  }

  try {
    const url = new URL(value)

    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return null
    }

    return {
      protocol: url.protocol.replace(':', '') as 'http' | 'https',
      hostname: url.hostname,
      port: url.port,
      pathname,
    }
  } catch {
    return null
  }
}

const productionMediaPatterns = [
  remotePatternFromUrl(process.env.STRAPI_URL, '/uploads/**'),
  remotePatternFromUrl(process.env.S3_PUBLIC_URL),
].filter((pattern): pattern is RemotePattern => pattern !== null)

const nextConfig: NextConfig = {
  output: 'standalone',
  turbopack: {
    root: resolve(__dirname, '../..'),
  },
  images: {
    remotePatterns: [...localStrapiPatterns, ...productionMediaPatterns],
  },
  async redirects() {
    return [
      {
        source: '/projects',
        destination: '/cases',
        permanent: true,
      },
      ...Object.entries(LEGACY_PROJECT_REDIRECTS).map(([id, slug]) => ({
        source: `/projects/${id}`,
        destination: `/cases/${slug}`,
        permanent: true,
      })),
      {
        source: '/projects/:id(\\d+)',
        destination: '/cases',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
