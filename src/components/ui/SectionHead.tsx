import { useRef, type ReactNode } from 'react'
import { gsap, SplitText, useGSAP, MOTION_OK } from '@/lib/motion'

interface SectionHeadProps {
  id: string
  sector: string
  children: ReactNode
  aside?: ReactNode
  from?: 'below' | 'above' | 'chars'
}

export function SectionHead({ id, sector, children, aside, from = 'below' }: SectionHeadProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const split = SplitText.create('.sh-title', { type: from === 'chars' ? 'chars,lines' : 'lines', mask: 'lines' })
        const targets = from === 'chars' ? split.chars : split.lines
        gsap.from(targets, {
          yPercent: from === 'above' ? -105 : 105,
          rotate: from === 'chars' ? 6 : 0,
          duration: 1.2,
          stagger: from === 'chars' ? 0.03 : 0.1,
          scrollTrigger: { trigger: ref.current, start: 'top 82%' },
        })
        gsap.from('.sh-sector', {
          autoAlpha: 0,
          x: -24,
          duration: 1,
          scrollTrigger: { trigger: ref.current, start: 'top 82%' },
        })
        return () => split.revert()
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className="relative z-1 mb-[clamp(32px,5vw,72px)] flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12">
      <div className="flex flex-col gap-5">
        <span className="sh-sector tag self-start">{sector}</span>
        <h2 id={id} className="sh-title display max-w-[14ch] text-h2 text-ink">
          {children}
        </h2>
      </div>
      {aside}
    </div>
  )
}

export function Muted({ children }: { children: ReactNode }) {
  return <span className="outline-text">{children}</span>
}
