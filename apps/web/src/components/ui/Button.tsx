import type { ComponentProps } from 'react'
import Link from 'next/link'
import clsx from 'clsx'

type ButtonProps = ComponentProps<typeof Link> & {
  variant?: 'primary' | 'ghost'
}

export function Button({
  children,
  className,
  href,
  variant = 'primary',
  ...props
}: ButtonProps) {
  return (
    <Link
      className={clsx('button', `button--${variant}`, className)}
      href={href}
      {...props}
    >
      {children}
    </Link>
  )
}
