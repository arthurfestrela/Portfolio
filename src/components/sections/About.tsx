import { Muted, SectionHead } from '@/components/ui/SectionHead'

const FACTS = [
  { k: 'Base', v: 'Bahia, Brasil' },
  { k: 'Foco', v: 'Web · Front-end · Back-end · Branding' },
  { k: 'Atuação', v: 'Freelancer — clientes ao redor do mundo' },
  { k: 'Agora', v: 'Construindo Horinha & Estoquei.ia' },
]

export function About() {
  return (
    <section id="about" className="section flex flex-col bg-surface-1" data-statement aria-labelledby="about-h">
      <div className="wrap flex flex-1 flex-col">
        <SectionHead id="about-h" sector="S.04 — Sobre">
          Quem <Muted>sou</Muted>
        </SectionHead>
        <div className="flex flex-1 flex-col gap-12 lg:grid lg:grid-cols-12 lg:gap-6">
          <p className="text-[clamp(1.625rem,1rem+2vw,2.75rem)] leading-[1.15] font-medium tracking-[-0.03em] text-pretty text-ink-subtle lg:col-span-7">
            Me chamo Arthur Estrela e sou um desenvolvedor focado em criar soluções digitais que
            unem <span className="text-ink">estética e performance técnica.</span>
          </p>
          <dl className="mt-auto flex flex-col lg:col-span-5 lg:col-start-8 lg:mt-0 lg:justify-between">
            {FACTS.map((fact) => (
              <div
                key={fact.k}
                className="flex flex-col gap-1 border-t border-hairline py-5 sm:flex-row lg:py-8 sm:items-baseline sm:justify-between sm:gap-6"
              >
                <dt className="eyebrow shrink-0">{fact.k}</dt>
                <dd className="text-body text-ink sm:text-right">{fact.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
