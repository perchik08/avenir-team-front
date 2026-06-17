import Image from 'next/image'

import { FALLBACK_BLOG_COVER, IMAGE_SIZES, getStrapiMediaUrl } from '@/lib/media'
import type { StrapiMedia } from '@/types/strapi'

type ImageBlockProps = {
  image?: StrapiMedia | null
}

export function ImageBlock({ image }: ImageBlockProps) {
  const src = getStrapiMediaUrl(image?.url) ?? FALLBACK_BLOG_COVER
  const width = image?.width ?? IMAGE_SIZES.blogDetailCover.width
  const height = image?.height ?? IMAGE_SIZES.blogDetailCover.height
  const caption = image?.caption?.trim()
  const alt = image?.alternativeText?.trim() || caption || ''

  return (
    <figure className="rich-text__image">
      <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 960px) 860px, 100vw" />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}
