import { EffectGround } from '@/components/ui/EffectGround'
import { Muted, SectionHead } from '@/components/ui/SectionHead'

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

const MESH_PARAMS = { speed: 0, calm: 0.7, calmX: 0.2, calmY: 0.25 }

export function AIEdge() {
  return (
    <section id="ai" className="section isolate overflow-hidden" aria-labelledby="ai-h">
      <EffectGround
        effect="gradient-mesh"
        seed={4169}
        params={MESH_PARAMS}
        className="absolute inset-0 -z-10 opacity-60"
      />
      <div className="shell">
        <SectionHead id="ai-h" sector="S.03 — Diferencial">
          Engenharia <Muted>com IA</Muted>
        </SectionHead>
        <p className="mb-12 max-w-[52ch] text-statement text-pretty text-ink-muted max-sm:mb-8">
          Não uso IA como atalho — uso como <em className="not-italic text-ink">ferramenta de engenharia</em>. Domino o Claude
          Code e fluxos de desenvolvimento com agentes, o que me permite entregar em dias o que
          levaria semanas, sem abrir mão de arquitetura e qualidade de código.
        </p>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {cards.map((card) => (
            <AICard key={card.num} card={card} />
          ))}
        </div>
      </div>
    </section>
  )
}

function AICard({ card }: { card: AICardData }) {
  return (
    <div className="card m-nolift flex flex-col gap-3 p-6">
      <span className="font-mono text-label text-ink-subtle">{card.num}</span>
      <h3 className="text-h3 font-medium text-ink">{card.title}</h3>
      <p className="text-body text-pretty text-ink-muted">{card.description}</p>
      <span className="mt-auto block min-w-0 rounded-md border border-hairline bg-canvas px-3 py-2.5 font-mono text-label break-words text-ink-muted">
        <b className="font-medium text-accent-text">{card.term.prefix}</b> {card.term.text}
      </span>
    </div>
  )
}
