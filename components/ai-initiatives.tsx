'use client'

import Image from 'next/image'
import { useState } from 'react'
import { aiInitiatives, aiInitiativeTypes, type AiInitiative } from '@/lib/ai-initiatives'

const ALL = 'All'

function InitiativeCard({ item }: { item: AiInitiative }) {
  return (
    <li className="flex flex-col gap-4 border-t pt-4">
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col gap-4"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
          {item.image ? (
            <Image
              src={item.image || '/placeholder.svg'}
              alt={`${item.name}`}
              fill
              sizes="(min-width: 1024px) 26vw, (min-width: 640px) 45vw, 100vw"
              className="object-cover grayscale transition duration-500 group-hover:grayscale-0"
            />
          ) : (
            <div className="flex h-full items-end p-4">
              <span className="font-mono text-xs font-light uppercase">{item.name}</span>
            </div>
          )}
        </div>

        <div className="flex items-baseline justify-between gap-4 font-mono text-xs font-light">
          <span>{item.number}</span>
          <span className="text-right">{item.place}</span>
        </div>

        <h4 className="text-base font-medium uppercase leading-snug tracking-tight text-pretty group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
          {item.name}
          <span aria-hidden="true" className="ml-2 font-mono text-xs font-light">
            {'>'}
          </span>
          <span className="sr-only"> (opens in a new tab)</span>
        </h4>
      </a>

      <p className="font-mono text-sm font-light leading-relaxed text-pretty">{item.description}</p>

      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-xs font-light text-muted-foreground">
        <span className="uppercase text-foreground">{item.type}</span>
        <span>{item.status}</span>
        {item.tags.map((tag) => (
          <span key={tag}>{`#${tag}`}</span>
        ))}
      </div>
    </li>
  )
}

export function AiInitiativesSection({ id, number }: { id: string; number: string }) {
  const [filter, setFilter] = useState<string>(ALL)
  const filters = [ALL, ...aiInitiativeTypes]
  const visible = filter === ALL ? aiInitiatives : aiInitiatives.filter((i) => i.type === filter)

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6 border-t pb-12 pt-6">
      <div className="flex flex-col gap-3 pb-8 md:flex-row md:items-baseline md:gap-8">
        <h3 id={`${id}-title`} className="flex gap-4 text-sm uppercase tracking-wide md:w-2/5">
          <span className="font-mono font-light">{number}</span>
          <span>AI Initiatives</span>
        </h3>
        <p className="font-mono text-sm font-light leading-relaxed md:flex-1">
          Buddhist organisations, temples, researchers and builders putting AI to work for the Dharma — from
          BuddhaBot in Bhutan&apos;s monasteries to open Tibetan datasets and canon-aware chat. Collected through
          Bodhi Lab Discovery.
        </p>
      </div>

      <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-x-6 gap-y-2 pb-8">
        {filters.map((f) => {
          const count = f === ALL ? aiInitiatives.length : aiInitiatives.filter((i) => i.type === f).length
          const active = f === filter
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={`text-sm uppercase tracking-wide underline-offset-4 ${
                active ? 'underline decoration-1' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {f}
              <span className="ml-1 font-mono text-xs font-light">{count}</span>
            </button>
          )
        })}
      </div>

      <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <InitiativeCard key={item.number} item={item} />
        ))}
      </ul>
    </section>
  )
}
