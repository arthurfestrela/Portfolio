import { useId } from 'react'
import { Star } from '@/components/ui/Star'

export function RingText({ text }: { text: string }) {
  const id = useId().replace(/:/g, '')
  const clean = text.replace(/\s*—\s*$/, '')
  return (
    <div className="relative size-full text-ink" aria-hidden="true">
      <svg viewBox="0 0 200 200" className="size-full animate-[spin_22s_linear_infinite]">
        <defs>
          <path id={`ring-${id}`} d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
        </defs>
        <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="64" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text className="fill-current font-mono text-[11.5px] tracking-[0.16em] uppercase">
          <textPath href={`#ring-${id}`} startOffset="0%">{clean}</textPath>
        </text>
        <text className="fill-current font-mono text-[11.5px] tracking-[0.16em] uppercase">
          <textPath href={`#ring-${id}`} startOffset="50%">{clean}</textPath>
        </text>
      </svg>
      <Star className="absolute inset-[34%] text-accent-text" />
    </div>
  )
}
