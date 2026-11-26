'use client'

import { useActionState } from 'react'
import { sendContact, type ContactState } from '@/app/actions'

const initial: ContactState = { status: 'idle', message: '' }

const fieldClass =
  'w-full border-b bg-transparent py-2 text-sm placeholder:text-muted-foreground focus:border-b-2 focus:outline-none'

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial)

  return (
    <form action={action} className="flex flex-col gap-6" noValidate>
      <div className="flex flex-col gap-1">
        <label htmlFor="contact-name" className="font-mono text-xs font-light">
          Name
        </label>
        <input id="contact-name" name="name" type="text" autoComplete="name" required className={fieldClass} />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="contact-email" className="font-mono text-xs font-light">
          Email
        </label>
        <input id="contact-email" name="email" type="email" autoComplete="email" required className={fieldClass} />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="contact-message" className="font-mono text-xs font-light">
          Message
        </label>
        <textarea id="contact-message" name="message" rows={4} required className={`${fieldClass} resize-none`} />
      </div>
      <div className="flex items-center justify-between gap-4">
        <p
          role="status"
          aria-live="polite"
          className={`text-sm ${state.status === 'error' ? 'text-destructive' : ''}`}
        >
          {state.message}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="flex shrink-0 items-center gap-6 border-b pb-1.5 font-mono text-xs font-light tracking-wide disabled:opacity-50"
        >
          {pending ? 'Sending' : 'Send'} <span aria-hidden="true">&gt;</span>
        </button>
      </div>
    </form>
  )
}
