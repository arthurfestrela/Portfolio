import { useRef } from 'react'
import { Muted, SectionHead } from '@/components/ui/SectionHead'
import { StarField } from '@/components/motion/StarField'
import { gsap, SplitText, useGSAP, MOTION_OK } from '@/lib/motion'

interface AICardData {
  num: string
  title: string
  description: string
  term: { prefix: string; text: string }
}

const cards: AICardData[] = [
  {
    num: '/01',
    title: 'Claude Code no terminal',
    description:
      'Desenvolvimento direto no repositório: refatorações, migrações e features implementadas com revisão de cada mudança antes do commit.',
    term: { prefix: '$', text: 'claude — plan, implement, test, commit' },
  },
  {
    num: '/02',
    title: 'Agentes & automação',
    description:
      'Fluxos com agentes para tarefas repetitivas — geração de código, testes e integrações — mantendo o controle humano sobre as decisões de produto.',
    term: { prefix: '>', text: 'agentes + MCP + pipelines' },
  },
  {
    num: '/03',
    title: 'Da ideia ao deploy',
    description:
      'Ciclo completo: validação, protótipo, MVP e produção. Os SaaS deste portfólio nascem e evoluem dentro desse fluxo acelerado.',
    term: { prefix: '#', text: 'prototype → mvp → production' },
  },
]

export function AIEdge() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const split = SplitText.create('.ai-statement', { type: 'words' })
        gsap.fromTo(
          split.words,
          { opacity: 0.18 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: { trigger: '.ai-statement', start: 'top 80%', end: 'bottom 45%', scrub: true },
          },
        )
        gsap.from('.ai-card', {
          yPercent: 30,
          rotate: (i) => [-4, 3, -2][i] ?? 0,
          autoAlpha: 0,
          duration: 1.2,
          stagger: 0.12,
          scrollTrigger: { trigger: '.ai-cards', start: 'top 85%' },
        })
        gsap.utils.toArray<HTMLElement>('.ai-type').forEach((el) => {
          const text = el.dataset.text ?? ''
          gsap.fromTo(
            el,
            { clipPath: 'inset(0 100% 0 0)' },
            {
              clipPath: 'inset(0 0% 0 0)',
              duration: text.length * 0.035,
              ease: `steps(${text.length})`,
              scrollTrigger: { trigger: el, start: 'top 92%' },
            },
          )
        })
        return () => split.revert()
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="ai" className="chapter-accent section isolate overflow-hidden rounded-[var(--round)] max-sm:rounded-none" aria-labelledby="ai-h">
      <StarField className="absolute inset-0 -z-10 size-full text-[#fdf0e3]" />
      <div className="wrap relative">
        <SectionHead id="ai-h" sector="S.03 — Diferencial">
          Engenharia <Muted>com IA</Muted>
        </SectionHead>
        <p className="ai-statement mb-[clamp(40px,6vw,88px)] max-w-[30ch] text-[clamp(1.75rem,1rem+2.6vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.02em] text-pretty">
          Não uso IA como atalho — uso como <em className="not-italic underline decoration-[1.5px] underline-offset-[0.12em]">ferramenta de engenharia</em>. Domino o Claude
          Code e fluxos de desenvolvimento com agentes, o que me permite entregar em dias o que
          levaria semanas, sem abrir mão de arquitetura e qualidade de código.
        </p>
        <ul className="ai-cards grid grid-cols-1 gap-3 lg:grid-cols-3">
          {cards.map((card) => (
            <li key={card.num} className="ai-card flex">
              <div className="panel flex w-full flex-col gap-4 bg-[#141329]/25 p-6 backdrop-blur-[2px]">
                <div className="flex items-center justify-between">
                  <span className="display text-[3rem] leading-none">{card.num}</span>
                  <span className="seal size-10 text-lg" aria-hidden="true">
                    {card.term.prefix}
                  </span>
                </div>
                <h3 className="display text-h3">{card.title}</h3>
                <p className="text-body text-pretty text-ink-muted">{card.description}</p>
                <span data-ui className="mt-auto block min-w-0 rounded-full border-[1.5px] border-hairline-strong px-4 py-3 font-mono text-label break-words">
                  <b className="font-semibold">{card.term.prefix}</b>{' '}
                  <span className="ai-type" data-text={card.term.text}>
                    {card.term.text}
                  </span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
