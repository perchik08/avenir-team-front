'use client'

import * as React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Search, X } from 'lucide-react'
import { HOME_FAQ } from '@/features/home/content'

const TOP_FAQ_LIMIT = 5

type FaqItem = (typeof HOME_FAQ.items)[number]

function normalizeSearchValue(value: string) {
  return value.toLocaleLowerCase('ru-RU').trim()
}

function getSearchTokens(query: string) {
  return normalizeSearchValue(query).split(/\s+/).filter(Boolean)
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function matchesQuery(item: FaqItem, tokens: string[]) {
  if (tokens.length === 0) return true

  const haystack = normalizeSearchValue(`${item.question} ${item.answer}`)
  return tokens.every((token) => haystack.includes(token))
}

function highlightMatches(text: string, query: string): React.ReactNode {
  const tokens = Array.from(new Set(getSearchTokens(query)))
  if (tokens.length === 0) return text

  const pattern = tokens
    .sort((first, second) => second.length - first.length)
    .map(escapeRegExp)
    .join('|')

  const parts = text.split(new RegExp(`(${pattern})`, 'gi'))

  return parts.map((part, index) => {
    if (!part) return null
    const isMatch = tokens.includes(normalizeSearchValue(part))

    return isMatch ? (
      <mark key={`${part}-${index}`} className="block12__highlight">
        {part}
      </mark>
    ) : (
      part
    )
  })
}

export function FaqSection() {
  const [query, setQuery] = React.useState('')
  const [manualOpenState, setManualOpenState] = React.useState<{ query: string; itemId: string | null } | null>(null)

  const searchTokens = React.useMemo(() => getSearchTokens(query), [query])
  const isSearching = searchTokens.length > 0

  const visibleItems = React.useMemo(() => {
    if (!isSearching) return HOME_FAQ.items.slice(0, TOP_FAQ_LIMIT)

    return HOME_FAQ.items.filter((item) => matchesQuery(item, searchTokens))
  }, [isSearching, searchTokens])

  const openItemId = manualOpenState?.query === query ? manualOpenState.itemId : visibleItems[0]?.id ?? null

  const clearSearch = () => setQuery('')

  return (
    <motion.section
      id="faq"
      className="block12"
      aria-label="Часто задаваемые вопросы"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="block12__inner">
        <div className="block12__header">
          <h2 className="block12__title">{HOME_FAQ.title}</h2>
          <p className="block12__subtitle">{HOME_FAQ.subtitle}</p>
        </div>

        <div className="block12__panel">
          <div className="block12__search-wrap">
            <Search className="block12__search-icon" aria-hidden />
            <input
              className="block12__search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={HOME_FAQ.searchPlaceholder}
              aria-label={HOME_FAQ.searchPlaceholder}
            />
            {query ? (
              <button type="button" className="block12__search-clear" onClick={clearSearch} aria-label="Очистить поиск">
                <X aria-hidden />
              </button>
            ) : null}
          </div>

          <AnimatePresence mode="popLayout" initial={false}>
            {visibleItems.length > 0 ? (
              <motion.div className="block12__list" role="list" layout>
                {visibleItems.map((item, index) => {
                  const isOpen = openItemId === item.id
                  const questionId = `block12-question-${item.id}`
                  const answerId = `block12-answer-${item.id}`

                  return (
                    <motion.article
                      key={item.id}
                      className={`block12__item ${isOpen ? 'block12__item--open' : ''}`}
                      role="listitem"
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: 'easeOut' }}
                    >
                      <button
                        id={questionId}
                        type="button"
                        className="block12__question"
                        onClick={() => setManualOpenState({ query, itemId: isOpen ? null : item.id })}
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                      >
                        <span className="block12__num">{String(index + 1).padStart(2, '0')}</span>
                        <span className="block12__question-text">{highlightMatches(item.question, query)}</span>
                        <ChevronDown className="block12__chevron" aria-hidden />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <motion.div
                            id={answerId}
                            className="block12__answer-wrapper"
                            role="region"
                            aria-labelledby={questionId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <motion.div
                              className="block12__answer-motion"
                              initial={{ y: -6, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              exit={{ y: -4, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <div className="block12__answer">{highlightMatches(item.answer, query)}</div>
                            </motion.div>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </motion.article>
                  )
                })}
              </motion.div>
            ) : (
              <motion.p
                key="empty"
                className="block12__empty"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                {HOME_FAQ.emptyText}
              </motion.p>
            )}
          </AnimatePresence>

          <div className="block12__cta">
            <span>Не нашли нужный ответ?</span>
            <a href="#request-form">Обсудить проект</a>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
