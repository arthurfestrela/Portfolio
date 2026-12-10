const BAND_ITEMS = [
  'Disponível para projetos',
  'Full Stack',
  'React',
  'TypeScript',
  'Node.js',
  'UI Engineering',
  'SaaS',
  'Engenharia com IA',
]

export function CobaltBand() {
  return (
    <div className="band pb-6 max-sm:hidden" aria-hidden="true">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-label text-ink-subtle">
        {BAND_ITEMS.map((text, i) => (
          <span key={text} className="inline-flex items-center gap-3">
            {text}
            {i < BAND_ITEMS.length - 1 && <i className="text-[0.5rem] not-italic text-accent-text">◆</i>}
          </span>
        ))}
      </p>
    </div>
  )
}
