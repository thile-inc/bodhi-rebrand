'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { journal, navItems, offerings } from '@/lib/site'

const index = [
  ...navItems.map((n) => ({ label: n.label, kind: 'Page', href: `#${n.id}` })),
  ...offerings.map((o) => ({ label: o.title, kind: `Buddhism x AI — ${o.tag}`, href: '/#buddhism-ai' })),
  ...journal.map((j) => ({ label: j.title, kind: `Community — ${j.tag}`, href: '/#community' })),
  { label: 'Community directory', kind: 'Community', href: '/community' },
  { label: 'Contact us', kind: 'About', href: '/#contact' },
]

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return index
    return index.filter((r) => r.label.toLowerCase().includes(q) || r.kind.toLowerCase().includes(q))
  }, [query])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Bodhi Lab"
      className="fixed inset-0 z-50 flex flex-col bg-background px-4 py-6 md:px-5"
    >
      <div className="flex items-center justify-between gap-4 border-b pb-3">
        <label htmlFor="site-search" className="sr-only">
          Search
        </label>
        <input
          ref={inputRef}
          id="site-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search"
          className="w-full bg-transparent text-2xl uppercase tracking-wide placeholder:text-muted-foreground focus:outline-none md:text-4xl"
        />
        <button type="button" onClick={onClose} className="shrink-0 font-mono text-sm">
          Close ×
        </button>
      </div>
      <ul className="mt-6 flex flex-col overflow-y-auto">
        {results.length === 0 && (
          <li className="py-3 text-sm text-muted-foreground">No results for &ldquo;{query}&rdquo;</li>
        )}
        {results.map((r) => (
          <li key={r.label} className="border-b border-foreground/15">
            <a
              href={r.href}
              onClick={onClose}
              className="flex items-baseline justify-between gap-6 py-3 hover:underline"
            >
              <span className="text-sm uppercase">{r.label}</span>
              <span className="shrink-0 font-mono text-xs font-light text-muted-foreground">{r.kind}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
