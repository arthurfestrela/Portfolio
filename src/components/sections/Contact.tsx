import { useRef } from 'react'
import { Footer } from '@/components/layout/Footer'
import { ContactForm } from './ContactForm'
import { CobaltBand } from './CobaltBand'
import { gsap, SplitText, useGSAP, MOTION_OK } from '@/lib/motion'

const SOCIALS = [
  { href: 'https://www.instagram.com/arthurfestrela/', label: 'Instagram' },
  { href: 'https://www.linkedin.com/in/arthur-estrela-56a571316/', label: 'LinkedIn' },
  { href: 'https://github.com/arthurfestrela', label: 'GitHub' },
]

export function Contact() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const split = SplitText.create('.ct-title', { type: 'chars,lines', mask: 'lines' })
        gsap.from(split.chars, {
          yPercent: 110,
          rotate: 8,
          duration: 1.1,
          stagger: 0.025,
          scrollTrigger: { trigger: '.ct-title', start: 'top 85%' },
        })
        gsap.from('.ct-side > *', {
          y: 40,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.08,
          scrollTrigger: { trigger: '.ct-side', start: 'top 85%' },
        })
        return () => split.revert()
      })
    },
    { scope: root },
  )

  return (
    <footer ref={root} id="contact" className="closing relative pt-3" aria-labelledby="contact-h">
      <CobaltBand reverse />
      <div className="section wrap">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col lg:col-span-7">
            <p className="tag self-start">
              <span className="live-dot" aria-hidden="true" />
              Disponível para projetos
            </p>
            <h2 id="contact-h" className="ct-title display mt-6 text-giant text-ink">
              Vamos criar{" "}
              <br />
              <span className="outline-text">juntos?</span>
            </h2>
          </div>
          <div className="ct-side flex flex-col justify-end lg:col-span-5">
            <p className="max-w-[42ch] text-lead text-pretty text-ink-muted">
              Tem um projeto em mente? Me manda uma mensagem ou entre em contato direto pelo
              e-mail. Respondo em até 24h.
            </p>
            <a
              href="mailto:arthurfestrela@gmail.com"
              className="draw-link mt-6 self-start text-[clamp(1.25rem,1rem+1vw,1.75rem)] font-semibold tracking-[-0.02em] break-all text-ink"
            >
              arthurfestrela@gmail.com
            </a>
            <ul className="mt-5 flex flex-wrap gap-2">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener" className="nav-link tag h-11 px-5 font-sans text-[0.875rem] tracking-[0.02em] normal-case">
                    <span data-text={s.label}>{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="panel mt-[clamp(32px,4vw,56px)] p-[clamp(20px,3vw,40px)]">
          <ContactForm />
        </div>
      </div>
      <Footer />
    </footer>
  )
}
