import type { ElementType } from 'react'
import { projects, type Project } from '@/data/projects'
import { ExternalArrow } from '@/components/ui/Arrow'
import { Muted, SectionHead } from '@/components/ui/SectionHead'
import { TechMark } from '@/components/ui/TechMark'
import { techIcon } from '@/presentation/techIcons'
import { RAIL, RAIL_ITEM } from '@/presentation/rail'

export function Projects() {
  return (
    <section id="work" className="section flex flex-col lg:pb-12" aria-labelledby="work-h">
      <div className="wrap flex flex-1 flex-col">
        <SectionHead id="work-h" sector="S.01 — Projetos">
          Trabalhos <Muted>selecionados</Muted>
        </SectionHead>

        <ul className={`grid grid-cols-1 gap-6 max-sm:mt-auto lg:grid-cols-12 ${RAIL}`}>
          {projects.map((project) => (
            <li
              key={project.title}
              className={`card group flex ${project.href ? '' : 'm-nolift'} ${project.span === 7 ? 'lg:col-span-7' : 'lg:col-span-5'} ${RAIL_ITEM}`}
            >
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const Tag = (project.href ? 'a' : 'div') as ElementType

  return (
    <Tag
      {...(project.href ? { href: project.href, target: '_blank', rel: 'noopener' } : {})}
      className="flex w-full min-w-0 flex-col gap-3 rounded-[inherit] p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className="grid size-10 place-items-center rounded-md border border-hairline bg-surface-2 font-mono text-label font-medium text-ink"
            aria-hidden="true"
          >
            {project.glyph}
          </span>
          <span className="font-mono text-label text-ink-subtle">{project.index}</span>
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          {project.badges.map((badge) => (
            <span
              key={badge.label}
              className={badge.hot ? 'chip border-transparent bg-accent-subtle text-accent-text' : 'chip'}
            >
              {badge.hot && <span className="size-1.5 rounded-full bg-accent-text" aria-hidden="true" />}
              {badge.label}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-[1.5rem] leading-tight font-medium tracking-[-0.025em] text-balance text-ink">
          {project.title}
        </h3>
        <p className="max-w-[68ch] text-body text-pretty text-ink-muted">{project.description}</p>
      </div>

      <div className="mt-auto flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-t border-hairline pt-3">
        <ul className="flex flex-wrap gap-2" aria-label={`Stack de ${project.title}`}>
          {project.stack.map((tech) => (
            <li key={tech} className="chip h-7 pl-1 text-ink">
              <TechMark name={tech} size="sm" />
              <span translate="no" className={techIcon(tech) ? '' : 'pl-1'}>{tech}</span>
            </li>
          ))}
        </ul>

        <div className="flex min-h-8 flex-wrap items-center gap-x-5 gap-y-2">
          {project.links.map((link) =>
            link.soft ? (
              <span key={link.label} className="font-mono text-label text-ink-subtle">
                {link.label}
              </span>
            ) : (
              <span
                key={link.label}
                className="inline-flex items-center gap-1.5 text-small font-medium text-ink"
              >
                <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-bottom-left bg-no-repeat pb-0.5 transition-[background-size] duration-150 ease-ui group-hover:bg-[length:100%_1px] group-focus-within:bg-[length:100%_1px]">
                  {link.label}
                </span>
                <ExternalArrow />
              </span>
            ),
          )}
        </div>
      </div>
    </Tag>
  )
}
