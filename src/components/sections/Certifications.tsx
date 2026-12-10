import type { CSSProperties, ElementType } from 'react'
import { certs, type Cert } from '@/data/certs'
import { books, type Book } from '@/data/books'
import { ExternalArrow } from '@/components/ui/Arrow'
import { SectionHead } from '@/components/ui/SectionHead'
import { RAIL, RAIL_ITEM } from '@/presentation/rail'

export function Certifications() {
  return (
    <section id="certs" className="section flex flex-col [--h:2]" aria-labelledby="certs-h">
      <div className="wrap flex flex-1 flex-col">
        <div className="flex flex-col max-sm:min-h-[calc(100svh-var(--padt)-var(--padb))] lg:min-h-[calc(100svh-var(--padt)-var(--padb))]">
          <SectionHead id="certs-h" sector="S.05 — Formação">
            Certifi<span>cados</span>
          </SectionHead>
          <ul className={`grid grid-cols-1 gap-6 max-sm:mt-auto sm:grid-cols-2 xl:grid-cols-4 ${RAIL}`}>
            {certs.map((cert) => (
              <li key={cert.title} className={`flex ${RAIL_ITEM}`}>
                <CertCard cert={cert} />
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-1 flex-col pt-24 max-sm:pt-[calc(var(--padt)+var(--padb))] lg:pt-[calc(var(--padt)+var(--padb))]">
          <div className="mb-10 flex flex-col gap-3 max-sm:mb-8">
            <span className="eyebrow">Leituras</span>
            <h3 className="text-statement font-medium text-ink">Livros lidos</h3>
          </div>
          <ul className={`mt-auto grid grid-cols-1 gap-6 md:grid-cols-3 ${RAIL}`}>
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
      className={`card group flex w-full flex-col gap-5 p-6 ${cert.href ? '' : 'm-nolift'}`}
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
        <h3 className="text-h3 font-medium text-balance text-ink">{cert.title}</h3>
        <p className="text-small text-ink-muted">
          {cert.metaPrefix} — {cert.metaLabel}: <b className="font-medium text-ink">{cert.metaValue}</b>
        </p>
      </div>
      <div className="mt-auto flex flex-col gap-2">
        <div className="flex items-baseline justify-between">
          <span className="eyebrow">{cert.progressLabel}</span>
          <span className="font-mono text-label text-ink tabular-nums">{cert.percent}%</span>
        </div>
        <div
          className="h-0.5 overflow-hidden rounded-full bg-hairline-strong"
          role="progressbar"
          aria-label={cert.title}
          aria-valuenow={cert.percent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <i className="block h-full w-(--fill) rounded-full bg-accent" style={{ '--fill': `${cert.percent}%` } as CSSProperties} />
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
        <span className="inline-flex items-center gap-1.5 border-t border-hairline pt-4 text-small font-medium text-ink">
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-bottom-left bg-no-repeat pb-0.5 transition-[background-size] duration-150 ease-ui group-hover:bg-[length:100%_1px]">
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
    <a href={book.href} target="_blank" rel="noopener" className="card group flex w-full flex-col overflow-hidden">
      <div className="m-zoom grid h-[26rem] place-items-center border-b border-hairline bg-surface-2 p-6">
        <img
          src={book.cover}
          alt={`Capa do livro ${book.title}`}
          loading="lazy"
          decoding="async"
          width={400}
          height={600}
          className="h-full w-auto rounded-[3px] object-contain shadow-[0_12px_28px_-12px_rgb(0_0_0/0.5)]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <h3 className="text-h3 font-medium text-balance text-ink">{book.title}</h3>
        <p className="text-small text-ink-muted">
          {book.author} — <b className="font-medium text-ink">{book.publisher}</b>
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-small font-medium text-ink">
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-bottom-left bg-no-repeat pb-0.5 transition-[background-size] duration-150 ease-ui group-hover:bg-[length:100%_1px]">
            Ver na Novatec
          </span>
          <ExternalArrow />
        </span>
      </div>
    </a>
  )
}
