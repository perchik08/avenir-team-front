import Link from 'next/link'

type CtaBlockProps = {
  title?: string
  description?: string
  label?: string
  url?: string
}

export function CtaBlock({ title, description, label, url }: CtaBlockProps) {
  if (!title && !description && !label) {
    return null
  }

  const href = url || '/#contacts'
  const isInternal = href.startsWith('/')
  const cta = <span>{label || 'Обсудить проект'}</span>

  return (
    <aside className="rich-text__cta">
      {title ? <strong>{title}</strong> : null}
      {description ? <p>{description}</p> : null}
      {isInternal ? (
        <Link href={href}>{cta}</Link>
      ) : (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {cta}
        </a>
      )}
    </aside>
  )
}
