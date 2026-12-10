import { Clock } from '@/components/ui/Clock'

export function Footer() {
  return (
    <div className="wrap pb-6">
      <div className="flex flex-col gap-3 border-t-[1.5px] border-hairline-strong pt-4 font-mono text-label text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 Arthur Estrela</span>
        <span aria-hidden="true">Portfólio — 2026</span>
        <span className="tabular-nums">
          BA, Brasil — <Clock />
        </span>
      </div>
    </div>
  )
}
