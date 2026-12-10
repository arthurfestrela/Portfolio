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
      <p className="font-mono text-label leading-6 text-ink-subtle">
        {BAND_ITEMS.map((text, i) => (
          <span key={text}>
            {text}
            {i < BAND_ITEMS.length - 1 && <i className="mx-3 align-middle text-[0.5rem] not-italic text-accent-text">◆</i>}
          </span>
        ))}
      </p>
    </div>
  )
}
