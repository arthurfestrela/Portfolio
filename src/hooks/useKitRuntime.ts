import { useEffect } from 'react'

const MOTION = '/assets/motion/motion.js'
const MOMENTS = '/assets/moments/moments.js'

function load(url: string) {
  import(/* @vite-ignore */ url).catch(() => {
    document.documentElement.classList.add('m-enter-done', 'mo-safe')
  })
}

export function useKitRuntime() {
  useEffect(() => {
    load(MOTION)
    const later = () => load(MOMENTS)
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(later, { timeout: 3000 })
      return () => window.cancelIdleCallback(id)
    }
    const id = window.setTimeout(later, 1500)
    return () => window.clearTimeout(id)
  }, [])
}
