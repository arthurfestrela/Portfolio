import type { ReactNode } from 'react'
import { Arrow } from '@/components/ui/Arrow'
import { Clock } from '@/components/ui/Clock'

export function Hero({ band }: { band?: ReactNode }) {
  return (
    <section
      id="hero"
      className="hero hero--word section flex flex-col pt-[calc(var(--nav)+clamp(48px,9svh,96px))] pb-0"
      data-enter
      aria-labelledby="hero-h"
    >
      <div className="wrap flex flex-1 flex-col">
        <div className="hero-text flex flex-1 flex-col">
          <p className="eyebrow">Full Stack Developer — Bahia, Brasil</p>
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-6">
            <h1
              id="hero-h"
              data-enter-whole
              className="flex flex-col text-display font-medium text-ink lg:col-span-7"
            >
              <span className="line">
                <span className="name-case">ARTHUR</span>
              </span>
              <span className="line">
                <span className="name-case">ESTRELA</span>
              </span>
            </h1>

            <div className="flex flex-col items-start gap-8 lg:col-span-5 lg:col-start-8">
              <p className="max-w-[34rem] text-lead text-pretty text-ink-muted">
                Construo <strong className="font-medium text-ink">produtos SaaS e experiências digitais</strong> que unem estética
                precisa e performance técnica — do primeiro protótipo ao deploy em produção.
              </p>
              <a href="#work" className="btn btn--primary max-sm:w-full">
                <span>Ver projetos</span>
                <Arrow />
              </a>
            </div>
          </div>
          <div className="mt-auto pt-12 max-sm:pt-8">{band}</div>
        </div>

        <dl className="grid grid-cols-1 border-t border-hairline pt-5 pb-6 max-sm:gap-4 sm:grid-cols-[1.35fr_1fr_1fr]">
          <div className="flex flex-col gap-1.5 sm:pr-6">
            <dt className="eyebrow">Base</dt>
            <dd className="font-mono text-small text-ink tabular-nums">14.86°S / 40.84°W — BA, BR</dd>
          </div>
          <div className="flex flex-col gap-1.5 sm:border-l sm:border-hairline sm:px-6">
            <dt className="eyebrow">Hora local</dt>
            <dd className="font-mono text-small text-ink tabular-nums">
              <Clock /> GMT-3
            </dd>
          </div>
          <div className="flex flex-col gap-1.5 sm:border-l sm:border-hairline sm:pl-6">
            <dt className="eyebrow">Status</dt>
            <dd className="flex items-center gap-2 text-small font-medium text-ink">
              <span className="name-case">DISPONÍVEL PARA PROJETOS</span>
              <span className="live-dot" aria-hidden="true" />
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
