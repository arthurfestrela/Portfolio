import { useState } from 'react'
import { Marquee } from '@/components/Marquee'
import { SectionHead } from '@/components/ui/SectionHead'
import { TechMark } from '@/components/ui/TechMark'
import { Star } from '@/components/ui/Star'
import { techs, type Tech } from '@/data/techs'

function TechCard({ tech }: { tech: Tech }) {
  return (
    <div className="panel flex w-56 shrink-0 flex-col items-start justify-between gap-10 p-5 transition-[background-color,color] duration-500 ease-enter hover:bg-ink hover:text-canvas max-sm:w-40 max-sm:gap-6 motion-reduce:w-auto">
      <div className="flex w-full items-start justify-between">
        <TechMark name={tech.name} src={tech.icon} alt={tech.name} size="lg" />
        <Star className="size-4 text-accent-text" />
      </div>
      <span translate="no" className="display text-[clamp(1.5rem,1.1rem+1vw,2.25rem)] leading-none">{tech.name}</span>
    </div>
  )
}

export function TechStack() {
  const reversed = [...techs].reverse()
  const [paused, setPaused] = useState(false)

  return (
    <section id="tech" className="section overflow-hidden" aria-labelledby="tech-h">
      <div className="wrap">
        <SectionHead
          id="tech-h"
          sector="S.02 — Stack"
          from="above"
          aside={
            <button
              type="button"
              aria-label="Pausar animação das tecnologias"
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
              className="grid size-14 shrink-0 cursor-pointer place-items-center rounded-full border-[1.5px] border-hairline-strong text-ink transition-[background-color,color] duration-500 ease-enter hover:bg-ink hover:text-canvas motion-reduce:hidden"
            >
              <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
                {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 2h3v12H4zM9 2h3v12H9z" />}
              </svg>
            </button>
          }
        >
          Tecno<span className="outline-text">logias</span>
        </SectionHead>
      </div>

      <div className="flex -rotate-2 flex-col gap-3 py-6" data-paused={paused || undefined}>
        <Marquee items={techs} renderItem={(tech, key) => <TechCard key={key} tech={tech} />} />
        <Marquee items={reversed} reverse className="marquee--second" renderItem={(tech, key) => <TechCard key={key} tech={tech} />} />
      </div>
    </section>
  )
}
