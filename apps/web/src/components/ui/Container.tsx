import type { HTMLAttributes, ReactNode } from 'react'
import clsx from 'clsx'

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  size?: 'default' | 'wide'
}

export function Container({
  children,
  className,
  size = 'default',
  ...props
}: ContainerProps) {
  return (
    <div
      className={clsx(
        'container',
        size === 'wide' && 'container--wide',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
