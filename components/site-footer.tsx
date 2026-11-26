'use client'

import { useActionState } from 'react'
import { subscribe, type ContactState } from '@/app/actions'
import { Enso } from '@/components/site-header'

const columns = [
  [
    { label: '© Bodhi Lab', href: '#home' },
    { label: 'Buddhism x AI', href: '#buddhism-ai' },
    { label: 'Community', href: '#community' },
  ],
  [
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Substack', href: 'https://substack.com' },
  ],
]

const initial: ContactState = { status: 'idle', message: '' }

export function SiteFooter() {
  const [state, action] = useActionState(subscribe, initial)

  return (
    <footer className="border-t px-4 pb-4 pt-5 md:px-5">
      <div className="flex flex-col gap-16 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-24 lg:w-1/2">
          <nav aria-label="Footer" className="grid grid-cols-2 gap-y-6 text-xs md:grid-cols-4">
            {columns.map((col, i) => (
              <ul key={i} className="flex flex-col gap-1">
                {col.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
          <form action={action} className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-4 border-b pb-1.5">
              <label htmlFor="newsletter" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter"
                name="email"
                type="email"
                placeholder="Sign up for our newsletter"
                className="w-full bg-transparent text-xs placeholder:text-foreground focus:outline-none"
              />
              <button type="submit" className="shrink-0 text-xs">
                Submit &gt;
              </button>
            </div>
            <p role="status" aria-live="polite" className="min-h-4 text-xs text-muted-foreground">
              {state.message}
            </p>
          </form>
        </div>

        <p aria-hidden="true" className="self-end font-display text-[16vw] leading-[0.82] lg:text-[7vw]">
          <span className="block">
            B<Enso />D
          </span>
          <span className="flex justify-between">
            <span>H</span>
            <span>I</span>
          </span>
          <span className="block">
            L<span className="inline-block origin-bottom -skew-x-[18deg]">A</span>B
          </span>
        </p>
      </div>
    </footer>
  )
}
