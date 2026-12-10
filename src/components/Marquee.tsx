import type { ReactNode } from 'react'

interface MarqueeProps<T> {
  items: T[]
  renderItem: (item: T, key: string) => ReactNode
  reverse?: boolean
  className?: string
}

export function Marquee<T>({ items, renderItem, reverse = false, className = '' }: MarqueeProps<T>) {
  return (
    <div className={`marquee ${className}`}>
      <div className="marquee__track" data-reverse={reverse || undefined}>
        {items.map((item, i) => renderItem(item, `a-${i}`))}
        <div className="marquee__dup" aria-hidden="true">
          {items.map((item, i) => renderItem(item, `b-${i}`))}
        </div>
      </div>
    </div>
  )
}
