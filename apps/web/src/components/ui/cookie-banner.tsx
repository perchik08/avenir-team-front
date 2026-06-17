'use client'

import { useSyncExternalStore, useState } from 'react'
import Link from 'next/link'
import { Check, ChevronDown, ChevronUp, Cookie, Info, Shield, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const CONSENT_STORAGE_KEY = 'avenir-cookie-consent'
const PREFS_STORAGE_KEY = 'avenir-cookie-preferences'
const CONSENT_COOKIE_NAME = 'avenir_cookie_consent'
const PREFS_COOKIE_NAME = 'avenir_cookie_preferences'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365

export type ConsentStatus = 'accepted' | 'rejected' | 'custom'

export type CookiePreferences = {
  necessary: true
  functional: boolean
  analytics: boolean
  marketing: boolean
}

type OptionalCookieCategory = Exclude<keyof CookiePreferences, 'necessary'>

type CookieCategory = {
  id: keyof CookiePreferences
  label: string
  badge?: string
  description: string
}

const DEFAULT_COOKIE_PREFERENCES: CookiePreferences = {
  necessary: true,
  functional: false,
  analytics: false,
  marketing: false,
}

const ALL_COOKIE_PREFERENCES: CookiePreferences = {
  necessary: true,
  functional: true,
  analytics: true,
  marketing: true,
}

const COOKIE_CATEGORIES: CookieCategory[] = [
  {
    id: 'necessary',
    label: 'Необходимые',
    badge: 'обязательные',
    description: 'Нужны для базовой работы сайта, безопасности, отправки форм и сохранения вашего выбора по cookie.',
  },
  {
    id: 'functional',
    label: 'Функциональные',
    description: 'Помогают запоминать настройки интерфейса и улучшать удобство использования сайта.',
  },
  {
    id: 'analytics',
    label: 'Аналитические',
    description: 'Помогают понимать, как посетители используют сайт, чтобы мы могли улучшать структуру, контент и формы.',
  },
  {
    id: 'marketing',
    label: 'Маркетинговые',
    description: 'Могут использоваться для оценки эффективности рекламы и показа более релевантных предложений.',
  },
]

function isBrowser() {
  return typeof window !== 'undefined'
}

function isConsentStatus(value: string | null): value is ConsentStatus {
  return value === 'accepted' || value === 'rejected' || value === 'custom'
}

function getCookieValue(name: string) {
  if (!isBrowser()) return null

  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))
  return match ? decodeURIComponent(match[1]) : null
}

function setConsentCookie(name: string, value: string) {
  if (!isBrowser()) return

  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`
}

export function getStoredConsent(): ConsentStatus | null {
  if (!isBrowser()) return null

  try {
    const storedConsent = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    if (isConsentStatus(storedConsent)) return storedConsent
  } catch {
    // Ignore storage access errors, for example in restricted browser modes.
  }

  const cookieConsent = getCookieValue(CONSENT_COOKIE_NAME)
  return isConsentStatus(cookieConsent) ? cookieConsent : null
}

export function getCookiePreferences(): CookiePreferences | null {
  if (!isBrowser()) return null

  try {
    const storedPreferences = window.localStorage.getItem(PREFS_STORAGE_KEY)
    if (storedPreferences) {
      const parsed = JSON.parse(storedPreferences) as Partial<CookiePreferences>
      return {
        necessary: true,
        functional: Boolean(parsed.functional),
        analytics: Boolean(parsed.analytics),
        marketing: Boolean(parsed.marketing),
      }
    }
  } catch {
    // Ignore invalid JSON or blocked localStorage.
  }

  try {
    const cookiePreferences = getCookieValue(PREFS_COOKIE_NAME)
    if (!cookiePreferences) return null

    const parsed = JSON.parse(cookiePreferences) as Partial<CookiePreferences>
    return {
      necessary: true,
      functional: Boolean(parsed.functional),
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
    }
  } catch {
    return null
  }
}

export function hasCookiePermission(category: OptionalCookieCategory): boolean {
  return Boolean(getCookiePreferences()?.[category])
}

export function saveConsent(status: ConsentStatus, preferences: CookiePreferences) {
  if (!isBrowser()) return

  const normalizedPreferences: CookiePreferences = {
    necessary: true,
    functional: preferences.functional,
    analytics: preferences.analytics,
    marketing: preferences.marketing,
  }

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, status)
    window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(normalizedPreferences))
  } catch {
    // Cookie fallback below still preserves the user's choice.
  }

  setConsentCookie(CONSENT_COOKIE_NAME, status)
  setConsentCookie(PREFS_COOKIE_NAME, JSON.stringify(normalizedPreferences))
}

export function shouldShowBanner() {
  return getStoredConsent() === null
}

function subscribeToConsentChanges(onStoreChange: () => void) {
  if (!isBrowser()) return () => undefined

  const handleStorage = (event: StorageEvent) => {
    if (event.key === CONSENT_STORAGE_KEY || event.key === PREFS_STORAGE_KEY) {
      onStoreChange()
    }
  }

  window.addEventListener('storage', handleStorage)
  return () => window.removeEventListener('storage', handleStorage)
}

function getClientBannerSnapshot() {
  return shouldShowBanner()
}

function getServerBannerSnapshot() {
  return false
}

export function CookieBanner() {
  const shouldRenderBanner = useSyncExternalStore(subscribeToConsentChanges, getClientBannerSnapshot, getServerBannerSnapshot)
  const [isDismissed, setIsDismissed] = useState(false)
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false)
  const [preferences, setPreferences] = useState<CookiePreferences>(DEFAULT_COOKIE_PREFERENCES)

  if (!shouldRenderBanner || isDismissed) return null

  const handleAcceptAll = () => {
    saveConsent('accepted', ALL_COOKIE_PREFERENCES)
    setIsDismissed(true)
  }

  const handleRejectOptional = () => {
    saveConsent('rejected', DEFAULT_COOKIE_PREFERENCES)
    setIsDismissed(true)
  }

  const handleSavePreferences = () => {
    saveConsent('custom', preferences)
    setIsDismissed(true)
  }

  const togglePreference = (category: OptionalCookieCategory) => {
    setPreferences((current) => ({
      ...current,
      [category]: !current[category],
    }))
  }

  return (
    <aside className="cookie-banner" aria-labelledby="cookie-banner-title">
      <div className="cookie-banner__card">
        <button type="button" className="cookie-banner__close" onClick={() => setIsDismissed(true)} aria-label="Закрыть баннер cookie">
          <X aria-hidden />
        </button>

        <div className="cookie-banner__header">
          <span className="cookie-banner__icon" aria-hidden>
            <Cookie />
          </span>
          <div>
            <h2 id="cookie-banner-title" className="cookie-banner__title">Мы используем cookie</h2>
            <p className="cookie-banner__message">
              Мы используем cookie, чтобы сайт работал корректно, анализировать посещаемость и улучшать пользовательский опыт. Вы можете принять все cookie или настроить категории.
            </p>
          </div>
        </div>

        <p className="cookie-banner__legal">
          Подробнее — в{' '}
          <Link href="/privacy">Политике обработки персональных данных</Link>
          {' '}и{' '}
          <Link href="/terms">Пользовательском соглашении</Link>.
        </p>

        <div className="cookie-banner__actions">
          <button type="button" className="cookie-banner__button cookie-banner__button--primary" onClick={handleAcceptAll}>
            Принять все
          </button>
          <button type="button" className="cookie-banner__button cookie-banner__button--secondary" onClick={() => setIsPreferencesOpen((current) => !current)} aria-expanded={isPreferencesOpen} aria-controls="cookie-preferences-panel">
            {isPreferencesOpen ? 'Свернуть' : 'Настроить'}
            {isPreferencesOpen ? (
              <ChevronUp className={cn('cookie-banner__button-icon', 'cookie-banner__button-icon--open')} aria-hidden />
            ) : (
              <ChevronDown className="cookie-banner__button-icon" aria-hidden />
            )}
          </button>
          <button type="button" className="cookie-banner__button cookie-banner__button--ghost" onClick={handleRejectOptional}>
            Только необходимые
          </button>
        </div>

        <div id="cookie-preferences-panel" className={cn('cookie-banner__preferences', isPreferencesOpen && 'cookie-banner__preferences--open')} aria-hidden={!isPreferencesOpen}>
          <div className="cookie-banner__preferences-note">
            <Info aria-hidden />
            <span>Вы можете изменить дополнительные категории перед сохранением выбора.</span>
          </div>

          <div className="cookie-banner__preferences-list">
            {COOKIE_CATEGORIES.map((category) => {
              const isNecessary = category.id === 'necessary'
              const isEnabled = preferences[category.id]

              return (
                <div key={category.id} className="cookie-banner__preference-row">
                  <div className="cookie-banner__preference-copy">
                    <div className="cookie-banner__preference-heading">
                      <span className="cookie-banner__preference-label">{category.label}</span>
                      {category.badge ? <span className="cookie-banner__badge">{category.badge}</span> : null}
                    </div>
                    <p className="cookie-banner__preference-description">{category.description}</p>
                  </div>

                  <button
                    type="button"
                    className={cn('cookie-banner__toggle', isEnabled && 'cookie-banner__toggle--enabled', isNecessary && 'cookie-banner__toggle--locked')}
                    onClick={() => {
                      if (!isNecessary) togglePreference(category.id as OptionalCookieCategory)
                    }}
                    aria-label={`${category.label}: ${isEnabled ? 'включены' : 'выключены'}`}
                    aria-pressed={isEnabled}
                    disabled={isNecessary}
                  >
                    <span className="cookie-banner__toggle-thumb">
                      {isEnabled ? <Check aria-hidden /> : null}
                    </span>
                  </button>
                </div>
              )
            })}
          </div>

          <button type="button" className="cookie-banner__save" onClick={handleSavePreferences}>
            <Shield aria-hidden />
            Сохранить настройки
          </button>
        </div>
      </div>
    </aside>
  )
}
