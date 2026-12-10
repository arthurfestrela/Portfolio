import { useRef, useState, type FormEvent } from 'react'
import { submitContactForm } from '@/lib/contact'

type SendState = 'idle' | 'sending' | 'sent' | 'error'

const LABELS: Record<SendState, string> = {
  idle: 'Enviar mensagem',
  sending: 'Enviando…',
  sent: 'Enviado',
  error: 'Erro — tente novamente',
}

const FIELD =
  'w-full rounded-md border border-hairline-strong bg-surface-1 px-4 text-body text-ink outline-none transition-[border-color,box-shadow] duration-150 ease-ui hover:border-ink-subtle focus-visible:border-accent focus-visible:shadow-[0_0_0_1px_var(--accent),0_0_0_4px_var(--accent-subtle)]'

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [state, setState] = useState<SendState>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = formRef.current
    if (!form) return

    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value.trim(),
      email: (form.elements.namedItem('email') as HTMLInputElement).value.trim(),
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value.trim(),
    }

    setState('sending')
    try {
      await submitContactForm(data)
      form.reset()
      setState('sent')
      setTimeout(() => setState('idle'), 5000)
    } catch {
      setState('error')
      setTimeout(() => setState('idle'), 3000)
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="field flex flex-col gap-2">
        <label htmlFor="f-name" className="text-small font-medium text-ink-muted">
          Seu nome
        </label>
        <input type="text" name="name" id="f-name" autoComplete="name" required className={`${FIELD} h-12`} />
      </div>
      <div className="field flex flex-col gap-2">
        <label htmlFor="f-email" className="text-small font-medium text-ink-muted">
          Seu e-mail
        </label>
        <input
          type="email"
          name="email"
          id="f-email"
          autoComplete="email"
          spellCheck={false}
          required
          className={`${FIELD} h-12`}
        />
      </div>
      <div className="field flex flex-col gap-2">
        <label htmlFor="f-msg" className="text-small font-medium text-ink-muted">
          Fale sobre seu projeto
        </label>
        <textarea name="message" id="f-msg" required rows={4} className={`${FIELD} min-h-32 resize-y py-3`} />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <button
          type="submit"
          className="send-btn btn btn--primary max-sm:w-full"
          disabled={state === 'sending'}
        >
          <span aria-live="polite">{LABELS[state]}</span>
        </button>
        <p
          id="form-feedback"
          role="status"
          aria-hidden={state !== 'sent'}
          className={`text-small text-ink-muted transition-opacity duration-150 ${state === 'sent' ? 'opacity-100' : 'opacity-0'}`}
        >
          Mensagem enviada — te respondo em breve.
        </p>
      </div>
    </form>
  )
}
