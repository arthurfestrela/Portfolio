import { Footer } from '@/components/layout/Footer'
import { ContactForm } from './ContactForm'

const SOCIALS = [
  { href: 'https://www.instagram.com/arthurfestrela/', label: 'Instagram' },
  { href: 'https://www.linkedin.com/in/arthur-estrela-56a571316/', label: 'LinkedIn' },
  { href: 'https://github.com/arthurfestrela', label: 'GitHub' },
]

export function Contact() {
  return (
    <footer id="contact" className="section flex flex-col pb-0" aria-labelledby="contact-h">
      <div className="shell flex flex-1 flex-col">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <span className="live-dot" aria-hidden="true" />
              <span className="eyebrow text-ink-muted">Disponível para projetos</span>
            </div>
            <h2
              id="contact-h"
              data-moment="liquid-type"
              data-moment-opts='{"strength": 0.9}'
              className="mo-lt__type mt-6 text-giant font-medium text-ink"
            >
              Vamos criar
              <br />
              <span className="text-ink-subtle">juntos?</span>
            </h2>
            <p className="mt-10 max-w-[42ch] text-lead text-pretty text-ink-muted">
              Tem um projeto em mente? Me manda uma mensagem ou entre em contato direto pelo
              e-mail. Respondo em até 24h.
            </p>
            <a
              href="mailto:arthurfestrela@gmail.com"
              className="m-link mt-6 self-start text-[clamp(1.25rem,1rem+1vw,1.625rem)] font-medium tracking-[-0.02em] break-all text-ink"
            >
              arthurfestrela@gmail.com
            </a>
            <ul className="mt-4 flex flex-wrap gap-x-6">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener"
                    className="nav-link inline-flex min-h-11 items-center text-small font-medium"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <ContactForm />
          </div>
        </div>

        <Footer />
      </div>
    </footer>
  )
}
