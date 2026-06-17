import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * При смене маршрута (включая переход "назад") прокручивает страницу вверх.
 * Отключает автоматическое восстановление прокрутки браузером, чтобы при
 * возврате на список проектов не оказываться в середине списка.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (typeof window.history.scrollRestoration === 'undefined') return
    window.history.scrollRestoration = 'manual'
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
