import { useEffect, useState } from 'react'
import { Clock } from '@/components/ui/Clock'
import { ThemeToggle } from '@/components/ThemeToggle'

const LINKS = [
  { href: '#work', label: 'Projetos' },
  { href: '#tech', label: 'Stack' },
  { href: '#ai', label: 'IA' },
  { href: '#about', label: 'Sobre' },
  { href: '#contact', label: 'Contato' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <header className="nav fixed inset-x-0 top-0 z-50 h-(--nav) bg-canvas/90 backdrop-blur-md">
      <div className="wrap relative flex h-full items-center justify-between gap-6">
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <a href="#hero" aria-label="Início" className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-1 leading-none">
          <span className="display text-[1.5rem] leading-none text-ink">ARTHUR.E</span>
          <span className="font-mono text-[0.6875rem] tracking-[0.08em] text-ink-subtle">
            ESTRELA — DEV
          </span>
        </a>

        <div className="flex items-center gap-2 lg:gap-8">
          <nav aria-label="Principal" className="max-lg:hidden">
            <ul className="flex items-center gap-2 text-small font-medium">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="nav-link tag h-10 px-4 font-sans text-[0.875rem] tracking-[0.02em] normal-case">
                    <span data-text={link.label}>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <span className="font-mono text-label text-ink-subtle tabular-nums max-lg:hidden">
            <Clock />
          </span>
          <ThemeToggle />
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 cursor-pointer place-items-center rounded-full border-[1.5px] border-hairline-strong text-ink lg:hidden"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        hidden={!open}
        className="fixed inset-x-0 top-(--nav) bottom-0 overscroll-contain bg-canvas lg:hidden"
      >
        <ul className="wrap flex flex-col pt-4">
          {LINKS.map((link) => (
            <li key={link.href} className="border-b-[1.5px] border-hairline-strong">
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="display flex h-20 items-center text-[2.5rem] text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
