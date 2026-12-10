import type { ReactNode } from 'react'

interface SectionHeadProps {
  id: string
  sector: string
  children: ReactNode
  aside?: ReactNode
}

export function SectionHead({ id, sector, children, aside }: SectionHeadProps) {
  return (
    <div className="mb-12 flex flex-col gap-4 max-sm:mb-8 md:flex-row md:items-end md:justify-between md:gap-12">
      <div className="flex flex-col gap-4">
        <span className="eyebrow">{sector}</span>
        <h2 id={id} className="max-w-[18ch] text-h2 font-medium text-balance text-ink">
          {children}
        </h2>
      </div>
      {aside}
    </div>
  )
}

export function Muted({ children }: { children: ReactNode }) {
  return <span className="text-ink-subtle">{children}</span>
}
