import 'server-only'

import qs from 'qs'

import type { StrapiFetchOptions, StrapiQuery } from '@/types/strapi'

const API_PREFIX = '/api'
const DEFAULT_STRAPI_URL = 'http://localhost:1337'

export class StrapiRequestError extends Error {
  readonly status: number
  readonly statusText: string
  readonly url: string

  constructor(message: string, details: { status: number; statusText: string; url: string }) {
    super(message)
    this.name = 'StrapiRequestError'
    this.status = details.status
    this.statusText = details.statusText
    this.url = details.url
  }
}

function getStrapiBaseUrl(): string {
  const baseUrl = process.env.STRAPI_URL || DEFAULT_STRAPI_URL
  return baseUrl.replace(/\/+$/, '')
}

export function joinStrapiUrl(path: string, query?: StrapiQuery): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const apiPath = normalizedPath.startsWith(`${API_PREFIX}/`)
    ? normalizedPath
    : `${API_PREFIX}${normalizedPath}`
  const queryString = query
    ? qs.stringify(query, { addQueryPrefix: true, encodeValuesOnly: true })
    : ''

  return `${getStrapiBaseUrl()}${apiPath}${queryString}`
}

export async function strapiFetch<T>(
  path: string,
  query?: StrapiQuery,
  options?: StrapiFetchOptions,
): Promise<T> {
  const { tags, revalidate, headers, ...fetchOptions } = options ?? {}
  const url = joinStrapiUrl(path, query)
  const token = process.env.STRAPI_API_TOKEN
  const requestHeaders = new Headers(headers)

  if (!requestHeaders.has('Accept')) {
    requestHeaders.set('Accept', 'application/json')
  }

  if (token && !requestHeaders.has('Authorization')) {
    requestHeaders.set('Authorization', `Bearer ${token}`)
  }

  const nextOptions = tags || revalidate !== undefined
    ? {
        ...(tags ? { tags } : {}),
        ...(revalidate !== undefined ? { revalidate } : {}),
      }
    : undefined

  const response = await fetch(url, {
    ...fetchOptions,
    headers: requestHeaders,
    ...(nextOptions ? { next: nextOptions } : {}),
  })

  if (!response.ok) {
    throw new StrapiRequestError(
      `Strapi request failed: ${response.status} ${response.statusText}`,
      {
        status: response.status,
        statusText: response.statusText,
        url,
      },
    )
  }

  return (await response.json()) as T
}
