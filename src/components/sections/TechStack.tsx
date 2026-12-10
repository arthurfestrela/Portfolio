import { useState } from 'react'
import { Marquee } from '@/components/Marquee'
import { SectionHead } from '@/components/ui/SectionHead'
import { TechMark } from '@/components/ui/TechMark'
import { techs, type Tech } from '@/data/techs'

function TechCard({ tech }: { tech: Tech }) {
  return (
    <div className="flex w-48 shrink-0 flex-col items-start gap-4 max-sm:w-32 motion-reduce:w-auto">
      <TechMark name={tech.name} src={tech.icon} alt={tech.name} size="xl" />
      <span translate="no" className="text-h3 font-medium tracking-[-0.01em] text-ink max-sm:text-body">{tech.name}</span>
    </div>
  )
}

export function TechStack() {
  const reversed = [...techs].reverse()
  const [paused, setPaused] = useState(false)

  return (
    <section id="tech" className="section flex flex-col" aria-labelledby="tech-h">
      <div className="wrap flex flex-1 flex-col">
        <SectionHead
          id="tech-h"
          sector="S.02 — Stack"
          aside={
            <button
              type="button"
              aria-label="Pausar animação das tecnologias"
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
              className="marquee-toggle grid motion-reduce:hidden size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-hairline-strong text-ink-muted transition-colors duration-150 ease-ui hover:bg-surface-2 hover:text-ink"
            >
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
                {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 2h3v12H4zM9 2h3v12H9z" />}
              </svg>
            </button>
          }
        >
          Tecno<span>logias</span>
        </SectionHead>

        <div className="mt-auto flex flex-col gap-12" data-paused={paused || undefined}>
          <Marquee items={techs} renderItem={(tech, key) => <TechCard key={key} tech={tech} />} />
          <Marquee
            items={reversed}
            reverse
            className="marquee--second"
            renderItem={(tech, key) => <TechCard key={key} tech={tech} />}
          />
        </div>
      </div>
    </section>
  )
}
