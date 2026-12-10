import { useRef, useState } from 'react'
import { gsap, useGSAP, prefersReduced, announceReady } from '@/lib/motion'
import { Star } from '@/components/ui/Star'

const KEY = 'pre-seen'

function seen() {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export function Preloader() {
  const [show] = useState(() => !seen() && !prefersReduced())
  const [gone, setGone] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const count = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      if (!show) {
        announceReady()
        return
      }
      window.dispatchEvent(new Event('lenis:stop'))
      const state = { n: 0 }
      const tl = gsap.timeline({
        onComplete: () => {
          try {
            sessionStorage.setItem(KEY, '1')
          } catch {
            return
          }
          setGone(true)
        },
      })
      tl.from('.pre-line', { yPercent: 110, duration: 0.9, stagger: 0.08 })
        .from('.pre-star', { scale: 0, rotate: -180, duration: 1 }, 0.1)
        .to(state, {
          n: 100,
          duration: 1.3,
          ease: 'quart',
          onUpdate: () => {
            if (count.current) count.current.textContent = String(Math.round(state.n)).padStart(3, '0')
          },
        }, 0.15)
        .to('.pre-star', { rotate: 180, duration: 1.3, ease: 'quart' }, 0.15)
        .to('.pre-line', { yPercent: -110, duration: 0.7, stagger: 0.04, ease: 'swap' }, '+=0.05')
        .add(() => {
          window.dispatchEvent(new Event('lenis:start'))
          announceReady()
        }, '-=0.15')
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'swap' }, '-=0.35')
    },
    { scope: root },
  )

  if (!show || gone) return null

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-canvas p-[var(--gut)] text-ink [clip-path:inset(0_0_0_0)]"
      aria-hidden="true"
    >
      <div className="flex items-start justify-between">
        <span className="line-mask">
          <span className="pre-line display block text-[clamp(1.25rem,1rem+1vw,2rem)]">ARTHUR ESTRELA</span>
        </span>
        <Star className="pre-star size-10 text-accent-text" />
      </div>
      <div className="flex items-end justify-between gap-6">
        <span className="line-mask">
          <span className="pre-line eyebrow block text-ink">Portfólio — 2026</span>
        </span>
        <span className="line-mask">
          <span ref={count} className="pre-line display block text-[clamp(7rem,4rem+18vw,22rem)] leading-[0.8] tabular-nums">
            000
          </span>
        </span>
      </div>
    </div>
  )
}
