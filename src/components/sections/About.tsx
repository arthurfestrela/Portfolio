import { useRef } from 'react'
import { Muted, SectionHead } from '@/components/ui/SectionHead'
import { Ticker } from '@/components/motion/Ticker'
import { gsap, SplitText, useGSAP, MOTION_OK } from '@/lib/motion'

const FACTS = [
  { k: 'Base', v: 'Bahia, Brasil' },
  { k: 'Foco', v: 'Web · Front-end · Back-end · Branding' },
  { k: 'Atuação', v: 'Freelancer — clientes ao redor do mundo' },
  { k: 'Agora', v: 'Construindo Horinha & Estoquei.ia' },
]

export function About() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const split = SplitText.create('.about-text', { type: 'lines', mask: 'lines' })
        gsap.from(split.lines, {
          yPercent: 100,
          duration: 1.2,
          stagger: 0.09,
          scrollTrigger: { trigger: '.about-text', start: 'top 80%' },
        })
        gsap.from('.about-fact', {
          x: 80,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.1,
          scrollTrigger: { trigger: '.about-facts', start: 'top 85%' },
        })
        return () => split.revert()
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="about" className="chapter-invert section mt-3 overflow-hidden" aria-labelledby="about-h">
      <div className="absolute inset-y-0 right-0 hidden w-14 border-l-[1.5px] border-hairline-strong lg:block" aria-hidden="true">
        <div className="absolute top-0 left-full h-14 w-[200vh] origin-top-left rotate-90">
          <Ticker
            items={FACTS.map((f) => f.v)}
            speed={60}
            className="h-full items-center"
            itemClassName="font-mono text-label tracking-[0.12em] uppercase"
          />
        </div>
      </div>
      <div className="wrap relative lg:pr-16">
        <SectionHead id="about-h" sector="S.04 — Sobre" from="chars">
          Quem <Muted>sou</Muted>
        </SectionHead>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6">
          <p className="about-text text-[clamp(1.75rem,1rem+2.4vw,3.25rem)] leading-[1.08] font-medium tracking-[-0.025em] text-pretty text-ink-subtle lg:col-span-7">
            Me chamo Arthur Estrela e sou um desenvolvedor focado em criar soluções digitais que
            unem <span className="text-ink">estética e performance técnica.</span>
          </p>
          <dl className="about-facts flex flex-col gap-3 lg:col-span-5 lg:col-start-8">
            {FACTS.map((fact) => (
              <div key={fact.k} className="about-fact panel flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <dt className="eyebrow shrink-0">{fact.k}</dt>
                <dd className="display text-[clamp(1.25rem,1rem+0.7vw,1.625rem)] leading-tight sm:text-right">{fact.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
