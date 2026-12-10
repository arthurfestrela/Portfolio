import { Clock } from '@/components/ui/Clock'

export function Footer() {
  return (
    <div className="mt-auto pt-12">
      <div className="flex flex-col gap-3 border-t border-hairline pt-8" aria-hidden="true">
        <div className="text-[clamp(1.75rem,6.4vw,6.25rem)] leading-[0.9] font-semibold tracking-[-0.045em] whitespace-nowrap text-ink">
          ARTHUR ESTRELA
        </div>
        <div className="font-mono text-label text-ink-subtle">Portfólio — 2026</div>
      </div>
      <div className="mt-6 flex flex-col gap-2 border-t border-hairline py-4 font-mono text-label text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 Arthur Estrela</span>
        <span className="tabular-nums">
          BA, Brasil — <Clock />
        </span>
        <a href="#hero" className="nav-link inline-flex min-h-11 items-center self-start sm:self-auto">
          Voltar ao topo ↑
        </a>
      </div>
    </div>
  )
}
