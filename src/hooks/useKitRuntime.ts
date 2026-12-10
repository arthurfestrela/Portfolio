import { useEffect } from 'react'

const MODULES = ['/assets/motion/motion.js', '/assets/moments/moments.js']

export function useKitRuntime() {
  useEffect(() => {
    for (const url of MODULES) {
      import(/* @vite-ignore */ url).catch(() => {
        document.documentElement.classList.add('m-enter-done', 'mo-safe')
      })
    }
  }, [])
}
