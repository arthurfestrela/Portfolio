import { Ticker } from '@/components/motion/Ticker'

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

export function CobaltBand({ reverse = false, tone = 'line' }: { reverse?: boolean; tone?: 'line' | 'fill' }) {
  return (
    <div
      className={
        tone === 'fill'
          ? 'border-y-[1.5px] border-hairline-strong bg-accent py-3 text-accent-ink'
          : 'border-y-[1.5px] border-hairline-strong py-3 text-ink'
      }
    >
      <Ticker
        items={BAND_ITEMS}
        reverse={reverse}
        speed={46}
        itemClassName="display text-[clamp(1.75rem,1.2rem+2vw,3.25rem)] leading-none"
        star={<StarSep tone={tone} />}
      />
    </div>
  )
}

function StarSep({ tone }: { tone: 'line' | 'fill' }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-[0.6em] shrink-0 ${tone === 'fill' ? 'text-accent-ink' : 'text-accent-text'}`} aria-hidden="true">
      <path d="M12 0C12.6 6.6 17.4 11.4 24 12 17.4 12.6 12.6 17.4 12 24 11.4 17.4 6.6 12.6 0 12 6.6 11.4 11.4 6.6 12 0Z" fill="currentColor" />
    </svg>
  )
}
