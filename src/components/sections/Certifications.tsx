import { useRef, type CSSProperties, type ElementType } from 'react'
import { certs, type Cert } from '@/data/certs'
import { books, type Book } from '@/data/books'
import { ExternalArrow } from '@/components/ui/Arrow'
import { SectionHead } from '@/components/ui/SectionHead'
import { RAIL, RAIL_ITEM } from '@/presentation/rail'
import { gsap, useGSAP, MOTION_OK } from '@/lib/motion'

export function Certifications() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(`${MOTION_OK} and (min-width: 640px)`, () => {
        gsap.utils.toArray<HTMLElement>('.cert-grid, .book-grid').forEach((grid) => {
          gsap.from(grid.children, {
            y: 120,
            rotate: (i) => (i % 2 ? 3 : -3),
            autoAlpha: 0,
            duration: 1.2,
            stagger: 0.1,
            scrollTrigger: { trigger: grid, start: 'top 85%' },
          })
        })
        gsap.utils.toArray<HTMLElement>('.cert-bar').forEach((bar) => {
          gsap.from(bar, { scaleX: 0, transformOrigin: 'left', duration: 1.6, ease: 'quart', scrollTrigger: { trigger: bar, start: 'top 92%' } })
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="certs" className="section flex flex-col" aria-labelledby="certs-h">
      <div className="wrap flex flex-1 flex-col">
        <div className="flex flex-col">
          <SectionHead id="certs-h" sector="S.05 — Formação" from="above">
            Certifi<span className="outline-text">cados</span>
          </SectionHead>
          <ul className={`cert-grid grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 ${RAIL}`}>
            {certs.map((cert) => (
              <li key={cert.title} className={`flex ${RAIL_ITEM}`}>
                <CertCard cert={cert} />
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col pt-[clamp(72px,10vw,160px)]">
          <div className="mb-10 flex flex-col gap-4 max-sm:mb-8">
            <span className="tag self-start">Leituras</span>
            <h3 className="display text-[clamp(2.75rem,1.5rem+5vw,6rem)] leading-[0.9] text-ink">Livros lidos</h3>
          </div>
          <ul className={`book-grid grid grid-cols-1 gap-3 md:grid-cols-3 ${RAIL}`}>
            {books.map((book) => (
              <li key={book.title} className={`flex ${RAIL_ITEM}`}>
                <BookCard book={book} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function CertCard({ cert }: { cert: Cert }) {
  const Tag = (cert.href ? 'a' : 'div') as ElementType

  return (
    <Tag
      {...(cert.href ? { href: cert.href, target: '_blank', rel: 'noopener' } : {})}
      {...(cert.href ? { 'data-cursor': 'view' } : {})}
      className="card group flex w-full flex-col gap-5 p-6"
    >
      {cert.langs.length > 0 && (
        <div className="flex flex-wrap gap-x-3 gap-y-1.5">
          {cert.langs.map((lang) => (
            <span key={lang.name} className="inline-flex items-center gap-1.5 font-mono text-label text-ink-muted">
              <span
                className="size-2 rounded-full bg-(--lang)"
                style={{ '--lang': lang.color } as CSSProperties}
                aria-hidden="true"
              />
              {lang.name}
            </span>
          ))}
        </div>
      )}
      <div className="flex flex-col gap-2">
        <h3 className="display text-h3 text-ink">{cert.title}</h3>
        <p className="text-small text-ink-muted">
          {cert.metaPrefix} — {cert.metaLabel}: <b className="font-medium text-ink">{cert.metaValue}</b>
        </p>
      </div>
      <div className="mt-auto flex flex-col gap-2">
        <div className="flex items-baseline justify-between">
          <span className="eyebrow">{cert.progressLabel}</span>
          <span className="display text-[1.5rem] leading-none text-ink tabular-nums">{cert.percent}%</span>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full border-[1.5px] border-hairline-strong"
          role="progressbar"
          aria-label={cert.title}
          aria-valuenow={cert.percent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <i className="cert-bar block h-full w-(--fill) rounded-full bg-accent" style={{ '--fill': `${cert.percent}%` } as CSSProperties} />
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {cert.tags.map((tag) => (
          <span key={tag} className="chip h-6 px-2">
            {tag}
          </span>
        ))}
      </div>
      {cert.href && (
        <span className="inline-flex items-center gap-1.5 border-t-[1.5px] border-hairline pt-4 text-small font-semibold text-ink">
          <span className="draw-link">
            Ver certificado
          </span>
          <ExternalArrow />
        </span>
      )}
    </Tag>
  )
}

function BookCard({ book }: { book: Book }) {
  return (
    <a href={book.href} target="_blank" rel="noopener" data-cursor="view" className="card group flex w-full flex-col overflow-hidden">
      <div className="grid h-[26rem] place-items-center overflow-hidden border-b-[1.5px] border-hairline-strong bg-surface-2 p-6">
        <img
          src={book.cover}
          alt={`Capa do livro ${book.title}`}
          loading="lazy"
          decoding="async"
          width={400}
          height={600}
          className="h-full w-auto rounded-[3px] object-contain shadow-[0_20px_40px_-16px_rgb(0_0_0/0.6)] transition-transform duration-700 ease-enter group-hover:scale-[1.06] group-hover:-rotate-2"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <h3 className="display text-h3 text-ink">{book.title}</h3>
        <p className="text-small text-ink-muted">
          {book.author} — <b className="font-medium text-ink">{book.publisher}</b>
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-small font-medium text-ink">
          <span className="draw-link">
            Ver na Novatec
          </span>
          <ExternalArrow />
        </span>
      </div>
    </a>
  )
}
