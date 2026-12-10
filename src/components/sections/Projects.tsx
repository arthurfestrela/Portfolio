import { useRef, type ElementType } from 'react'
import { projects, type Project } from '@/data/projects'
import { ExternalArrow } from '@/components/ui/Arrow'
import { Muted, SectionHead } from '@/components/ui/SectionHead'
import { TechMark } from '@/components/ui/TechMark'
import { Star } from '@/components/ui/Star'
import { techIcon } from '@/presentation/techIcons'
import { gsap, useGSAP, MOTION_OK } from '@/lib/motion'

const FEATURED = 'Estoquei.ia'
const ordered = [...projects].sort((a, b) => Number(b.title === FEATURED) - Number(a.title === FEATURED))

const LAYOUT = [
  'lg:col-span-7 lg:row-span-2',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-12',
]

const ENTER = [
  { x: 0, y: 0, rotate: 0 },
  { x: 260, y: -140, rotate: 8 },
  { x: 320, y: 160, rotate: -7 },
  { x: -120, y: 260, rotate: 4 },
]

export function Projects() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const stage = root.current?.querySelector<HTMLElement>('.proj-stage')
        const cards = gsap.utils.toArray<HTMLElement>('.proj-card')
        if (!stage || cards.length === 0) return
        const [lead, ...rest] = cards

        const center = () => {
          const prev = lead.style.transform
          lead.style.transform = 'none'
          const s = stage.getBoundingClientRect()
          const c = lead.getBoundingClientRect()
          lead.style.transform = prev
          return {
            x: s.left + s.width / 2 - (c.left + c.width / 2),
            y: s.top + s.height / 2 - (c.top + c.height / 2),
          }
        }

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: stage,
            start: () => `top ${parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav')) || 72}px`,
            end: '+=90%',
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })

        tl.fromTo(
          lead,
          { x: () => center().x, y: () => center().y, scale: 1.32 },
          { x: 0, y: 0, scale: 1, duration: 1, ease: 'quart' },
        )
          .fromTo(
            rest,
            {
              x: (i) => ENTER[i + 1].x,
              y: (i) => ENTER[i + 1].y,
              rotate: (i) => ENTER[i + 1].rotate,
              autoAlpha: 0,
              scale: 0.86,
            },
            { x: 0, y: 0, rotate: 0, autoAlpha: 1, scale: 1, duration: 0.9, stagger: 0.12, ease: 'quart' },
            0.25,
          )
          .from('.proj-ghost', { autoAlpha: 0, duration: 0.4 }, 0)
          .to('.proj-ghost', { autoAlpha: 0, duration: 0.4 }, 0.55)

        gsap.to('.proj-cursor', {
          keyframes: [
            { x: 140, y: 40, duration: 1.4 },
            { x: 60, y: 120, duration: 1.2 },
            { x: 220, y: 90, duration: 1.3 },
            { x: 0, y: 0, duration: 1.4 },
          ],
          ease: 'quart',
          repeat: -1,
        })
      })

      mm.add(`${MOTION_OK} and (max-width: 1023px)`, () => {
        gsap.utils.toArray<HTMLElement>('.proj-card').forEach((card) => {
          gsap.from(card, {
            clipPath: 'inset(18% 6% 18% 6% round var(--round))',
            y: 60,
            duration: 1.2,
            scrollTrigger: { trigger: card, start: 'top 88%' },
          })
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="work" className="section" aria-labelledby="work-h">
      <div className="wrap">
        <SectionHead id="work-h" sector="S.01 — Projetos" from="chars">
          Trabalhos <Muted>selecionados</Muted>
        </SectionHead>
      </div>

      <div className="proj-stage relative flex min-h-[calc(100svh-var(--nav))] items-center py-6">
        <span
          className="proj-ghost display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[22vw] leading-none text-ink/[0.06] max-lg:hidden"
          aria-hidden="true"
        >
          {ordered[0]?.title}
        </span>
        <ul className="wrap relative grid grid-cols-1 gap-3 lg:grid-cols-12 lg:grid-rows-[auto_auto_auto]">
          {ordered.map((project, i) => (
            <li key={project.title} className={`proj-card flex ${LAYOUT[i] ?? 'lg:col-span-6'}`}>
              <ProjectWindow project={project} lead={i === 0} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ProjectWindow({ project, lead }: { project: Project; lead: boolean }) {
  const Tag = (project.href ? 'a' : 'div') as ElementType

  return (
    <Tag
      {...(project.href ? { href: project.href, target: '_blank', rel: 'noopener', 'data-cursor': 'view' } : {})}
      className={`card group flex w-full min-w-0 flex-col overflow-hidden ${lead ? 'bg-accent text-accent-ink [border-color:var(--accent)]' : ''}`}
    >
      <div className={`flex items-center justify-between gap-3 border-b-[1.5px] px-5 py-3 ${lead ? 'border-accent-ink/40' : 'border-hairline-strong'}`}>
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="size-3 rounded-full border-[1.5px] border-current" />
          <span className="size-3 rounded-full border-[1.5px] border-current" />
          <span className="size-3 rounded-full bg-current" />
        </div>
        <span className="font-mono text-label tracking-[0.08em]">{project.index}</span>
        <div className="flex flex-wrap justify-end gap-2">
          {project.badges.map((badge) => (
            <span
              key={badge.label}
              className={`chip ${lead ? 'border-accent-ink/50 text-accent-ink' : badge.hot ? 'border-accent-text text-accent-text' : ''}`}
            >
              {badge.hot && <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />}
              {badge.label}
            </span>
          ))}
        </div>
      </div>

      <div className={`relative flex flex-1 flex-col gap-4 ${lead ? 'p-[clamp(20px,3vw,40px)]' : 'p-6'}`}>
        <div className="flex items-start justify-between gap-4">
          <h3 className={`display leading-[0.9] ${lead ? 'text-[clamp(2.25rem,1rem+5.5vw,7.5rem)]' : 'text-[clamp(1.875rem,1.25rem+1.8vw,3rem)]'}`}>
            {project.title}
          </h3>
          <span
            className={`seal shrink-0 font-display ${lead ? 'size-[clamp(56px,6vw,96px)] border-accent-ink text-[clamp(1.25rem,1rem+1vw,2rem)]' : 'size-14 text-xl'}`}
            aria-hidden="true"
          >
            {project.glyph}
          </span>
        </div>

        <p className={`max-w-[62ch] text-pretty ${lead ? 'text-lead text-accent-ink/90' : 'text-body text-ink-muted'}`}>{project.description}</p>

        {lead && (
          <div className="proj-lead-ui pointer-events-none relative mt-2 h-24 max-lg:hidden" aria-hidden="true">
            <div className="absolute inset-x-0 top-1/2 h-px bg-accent-ink/30" />
            <div className="proj-cursor absolute top-2 left-4 flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="size-6 -rotate-12 fill-accent-ink">
                <path d="M3 2l7 19 2.6-7.4L20 11z" />
              </svg>
              <Star className="size-4 text-accent-ink" />
            </div>
          </div>
        )}

        <div className={`mt-auto flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-t-[1.5px] pt-4 ${lead ? 'border-accent-ink/40' : 'border-hairline'}`}>
          <ul className="flex flex-wrap gap-2" aria-label={`Stack de ${project.title}`}>
            {project.stack.map((tech) => (
              <li key={tech} className={`chip h-8 pl-1 ${lead ? 'border-accent-ink/50 text-accent-ink' : 'text-ink'}`}>
                <TechMark name={tech} size="sm" />
                <span translate="no" className={techIcon(tech) ? '' : 'pl-1'}>{tech}</span>
              </li>
            ))}
          </ul>

          <div className="flex min-h-8 flex-wrap items-center gap-x-5 gap-y-2">
            {project.links.map((link) =>
              link.soft ? (
                <span key={link.label} className={`font-mono text-label ${lead ? 'text-accent-ink/80' : 'text-ink-subtle'}`}>
                  {link.label}
                </span>
              ) : (
                <span key={link.label} className="inline-flex items-center gap-1.5 text-small font-semibold">
                  <span className="draw-link">{link.label}</span>
                  <ExternalArrow />
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </Tag>
  )
}
