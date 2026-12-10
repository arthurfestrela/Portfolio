import { useRef } from 'react'
import { Clock } from '@/components/ui/Clock'
import { gsap, useGSAP, MOTION_OK } from '@/lib/motion'

export function Footer() {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '.ft-name',
          { yPercent: 70, scaleY: 1.6, transformOrigin: '50% 100%' },
          {
            yPercent: 0,
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.8 },
          },
        )
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className="wrap overflow-hidden pb-6">
      <div className="flex flex-col gap-3 border-t-[1.5px] border-hairline-strong pt-4 font-mono text-label text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 Arthur Estrela</span>
        <span className="tabular-nums">
          BA, Brasil — <Clock />
        </span>
        <a href="#hero" className="nav-link inline-flex min-h-11 items-center self-start text-ink sm:self-auto">
          <span data-text="Voltar ao topo ↑">Voltar ao topo ↑</span>
        </a>
      </div>
      <div className="flex flex-col pt-2" aria-hidden="true">
        <div className="font-mono text-label text-ink-subtle">Portfólio — 2026</div>
        <div className="ft-name display text-center text-[14.6vw] leading-[0.82] whitespace-nowrap text-ink max-sm:text-[14vw]">
          ARTHUR ESTRELA
        </div>
      </div>
    </div>
  )
}
