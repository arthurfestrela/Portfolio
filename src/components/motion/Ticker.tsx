import { useRef, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from '@/lib/motion'
import { Star } from '@/components/ui/Star'

interface TickerProps {
  items: string[]
  reverse?: boolean
  speed?: number
  className?: string
  itemClassName?: string
  star?: ReactNode
  hidden?: boolean
}

export function Ticker({
  items,
  reverse = false,
  speed = 40,
  className = '',
  itemClassName = '',
  star,
  hidden = true,
}: TickerProps) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const tracks = gsap.utils.toArray<HTMLElement>('.ticker__track')
        if (reverse) gsap.set(tracks, { xPercent: -100 })
        const loop = gsap.to(tracks, {
          xPercent: reverse ? 0 : -100,
          duration: speed,
          ease: 'none',
          repeat: -1,
        })
        const skew = gsap.quickTo(tracks, 'skewX', { duration: 0.6, ease: 'quart' })
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const v = self.getVelocity()
            const sign = v < 0 ? -1 : 1
            const boost = 1 + Math.min(Math.abs(v) / 300, 4)
            gsap.to(loop, {
              timeScale: sign * boost,
              duration: 0.2,
              overwrite: true,
              onComplete: () => {
                gsap.to(loop, { timeScale: sign, duration: 1.2 })
              },
            })
            skew(gsap.utils.clamp(-8, 8, v / -260))
            gsap.delayedCall(0.15, () => skew(0))
          },
        })
        const onEnter = () => gsap.to(loop, { timeScale: 0.15, duration: 0.6, overwrite: true })
        const onLeave = () => gsap.to(loop, { timeScale: 1, duration: 0.6, overwrite: true })
        root.current?.addEventListener('mouseenter', onEnter)
        root.current?.addEventListener('mouseleave', onLeave)
        return () => {
          st.kill()
          root.current?.removeEventListener('mouseenter', onEnter)
          root.current?.removeEventListener('mouseleave', onLeave)
        }
      })
    },
    { scope: root },
  )

  const sep = star ?? <Star className="size-[0.62em] shrink-0 text-accent-text" />
  const list = (dup: boolean) => (
    <div className="ticker__track" aria-hidden={dup || undefined}>
      {[...items, ...items].map((text, i) => (
        <span key={`${text}-${i}`} className={`ticker__item ${itemClassName}`}>
          <span>{text}</span>
          {sep}
        </span>
      ))}
    </div>
  )

  return (
    <div ref={root} className={`ticker ${className}`} aria-hidden={hidden || undefined}>
      {list(false)}
      {list(true)}
    </div>
  )
}
