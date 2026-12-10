import { Muted, SectionHead } from '@/components/ui/SectionHead'

const FACTS = [
  { k: 'Base', v: 'Bahia, Brasil' },
  { k: 'Foco', v: 'Web · Front-end · Back-end · Branding' },
  { k: 'Atuação', v: 'Freelancer — clientes ao redor do mundo' },
  { k: 'Agora', v: 'Construindo Horinha & Estoquei.ia' },
]

export function About() {
  return (
    <section id="about" className="section bg-surface-1" aria-labelledby="about-h">
      <div className="shell">
        <SectionHead id="about-h" sector="S.04 — Sobre">
          Quem <Muted>sou</Muted>
        </SectionHead>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6">
          <p className="text-[clamp(1.75rem,0.9rem+2.6vw,3.25rem)] leading-[1.12] font-medium tracking-[-0.03em] text-pretty text-ink-subtle lg:col-span-7">
            Me chamo Arthur Estrela e sou um desenvolvedor focado em criar soluções digitais que
            unem <span className="text-ink">estética e performance técnica.</span>
          </p>
          <dl className="flex flex-col self-end lg:col-span-4 lg:col-start-9">
            {FACTS.map((fact) => (
              <div
                key={fact.k}
                className="flex flex-col gap-1 border-b border-hairline py-4 first:border-t sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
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
