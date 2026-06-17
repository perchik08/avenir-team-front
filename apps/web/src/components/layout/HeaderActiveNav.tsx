'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

export type NavItem = {
  label: string
  href: string
}

type HeaderActiveNavProps = {
  items: NavItem[]
}

const HOME_HASH_PREFIX = '/#'

function getHashId(href: string) {
  return href.startsWith(HOME_HASH_PREFIX) ? href.slice(HOME_HASH_PREFIX.length) : null
}

export function HeaderActiveNav({ items }: HeaderActiveNavProps) {
  const pathname = usePathname()
  const [activeHash, setActiveHash] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  const homeHashIds = useMemo(
    () => items.map((item) => getHashId(item.href)).filter(Boolean) as string[],
    [items],
  )

  useEffect(() => {
    if (pathname !== '/') {
      return
    }

    const updateActiveHash = () => {
      const headerOffset = 104
      let current = ''

      for (const id of homeHashIds) {
        const section = document.getElementById(id)
        if (!section) continue

        const rect = section.getBoundingClientRect()
        if (rect.top <= headerOffset) current = id
      }

      setActiveHash(current)
    }

    updateActiveHash()
    window.addEventListener('scroll', updateActiveHash, { passive: true })
    window.addEventListener('hashchange', updateActiveHash)

    return () => {
      window.removeEventListener('scroll', updateActiveHash)
      window.removeEventListener('hashchange', updateActiveHash)
    }
  }, [homeHashIds, pathname])

  const isActive = (href: string) => {
    const hashId = getHashId(href)

    if (hashId) {
      return pathname === '/' && activeHash === hashId
    }

    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const navList = (
    <ul className="main-nav__list">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            aria-current={isActive(item.href) ? 'page' : undefined}
            className={clsx(
              'main-nav__link',
              isActive(item.href) && 'main-nav__link--active',
            )}
            href={item.href}
            onClick={() => setIsOpen(false)}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  )

  return (
    <>
      <div className="main-nav__desktop">{navList}</div>
      <button
        aria-controls="mobile-main-nav"
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
        className="main-nav__toggle"
        onClick={() => setIsOpen((value) => !value)}
        type="button"
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
      <div
        className={clsx('main-nav__mobile', isOpen && 'main-nav__mobile--open')}
        id="mobile-main-nav"
      >
        {navList}
      </div>
    </>
  )
}
