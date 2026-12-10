import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReduced } from '@/lib/motion'

export function SmoothScroll() {
  useEffect(() => {
    if (prefersReduced()) return
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, anchors: { offset: 0 } })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    const onStop = () => lenis.stop()
    const onStart = () => lenis.start()
    window.addEventListener('lenis:stop', onStop)
    window.addEventListener('lenis:start', onStart)
    return () => {
      window.removeEventListener('lenis:stop', onStop)
      window.removeEventListener('lenis:start', onStart)
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  return null
}
