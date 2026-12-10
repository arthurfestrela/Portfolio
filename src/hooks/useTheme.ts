import { useCallback, useState } from 'react'
import { flushSync } from 'react-dom'

export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'theme'

type DocWithVT = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> }
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains('light') ? 'light' : 'dark'
  )

  const apply = useCallback((next: Theme) => {
    document.documentElement.classList.toggle('light', next === 'light')
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'light' ? '#fbefe2' : '#141329')
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      return
    }
  }, [])

  const toggleTheme = useCallback(
    (origin?: HTMLElement) => {
      const next: Theme = theme === 'light' ? 'dark' : 'light'
      const doc = document as DocWithVT
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!doc.startViewTransition || reduced || !origin) {
        apply(next)
        setTheme(next)
        return
      }
      const r = origin.getBoundingClientRect()
      const x = r.left + r.width / 2
      const y = r.top + r.height / 2
      const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
      const vt = doc.startViewTransition(() => {
        flushSync(() => {
          apply(next)
          setTheme(next)
        })
      })
      vt.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
          { duration: 750, easing: 'cubic-bezier(0.87, 0, 0.13, 1)', pseudoElement: '::view-transition-new(root)' },
        )
      })
    },
    [theme, apply],
  )

  return { theme, toggleTheme }
}
