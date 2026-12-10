import { useEffect, useRef, useState } from 'react'

interface FxControl {
  destroy?: () => void
}

interface FxModule {
  default: {
    mount: (
      el: HTMLElement,
      id: string,
      opts: { seed?: number; params?: Record<string, number> },
    ) => Promise<FxControl | undefined>
  }
}

const FX_URL = '/assets/effects/fx.js'

interface EffectGroundProps {
  effect: string
  seed: number
  params?: Record<string, number>
  className?: string
}

export function EffectGround({ effect, seed, params, className = '' }: EffectGroundProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [theme, setTheme] = useState(() => document.documentElement.classList.contains('light'))
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin: '600px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const observer = new MutationObserver(() => setTheme(root.classList.contains('light')))
    observer.observe(root, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || !near) return
    let control: FxControl | undefined
    let cancelled = false
    import(/* @vite-ignore */ FX_URL)
      .then((mod: FxModule) => mod.default.mount(el, effect, { seed, params }))
      .then((c) => {
        if (cancelled) c?.destroy?.()
        else control = c
      })
      .catch(() => {
        el.dataset.fxFailed = 'true'
      })
    return () => {
      cancelled = true
      control?.destroy?.()
    }
  }, [effect, seed, params, theme, near])

  return <div ref={ref} data-fx={effect} data-fx-seed={seed} aria-hidden="true" className={className} />
}
