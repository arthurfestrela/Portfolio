import { useEffect, useRef } from 'react'
import { gsap, FINE_POINTER, prefersReduced } from '@/lib/motion'

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReduced() || !window.matchMedia(FINE_POINTER).matches) return
    el.hidden = false
    gsap.set(el, { autoAlpha: 0 })
    let first = true
    const x = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'quart' })
    const y = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'quart' })
    const move = (e: PointerEvent) => {
      if (first) {
        first = false
        gsap.set(el, { x: e.clientX, y: e.clientY })
        gsap.to(el, { autoAlpha: 1, duration: 0.3 })
      }
      x(e.clientX)
      y(e.clientY)
      const target = (e.target as Element | null)?.closest<HTMLElement>('[data-cursor], a, button, input, textarea, label')
      const state = target?.dataset.cursor ?? (target ? 'link' : '')
      if (el.dataset.state !== state) el.dataset.state = state
    }
    const hide = () => gsap.to(el, { autoAlpha: 0, duration: 0.3 })
    const show = () => gsap.to(el, { autoAlpha: 1, duration: 0.3 })
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', hide)
    document.addEventListener('pointerenter', show)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', hide)
      document.removeEventListener('pointerenter', show)
    }
  }, [])

  return (
    <div ref={ref} className="cursor" hidden aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 17L17 7M9 7h8v8" />
      </svg>
    </div>
  )
}
