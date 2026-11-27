import type { Category, Organisation } from '@/lib/community'

function OrganisationRow({ org }: { org: Organisation }) {
  return (
    <li className="flex flex-col gap-4 border-t py-6 md:flex-row md:gap-8">
      <div className="flex flex-col gap-2 md:w-2/5">
        <h4 className="text-base font-medium uppercase leading-snug tracking-tight text-pretty">
          {org.url ? (
            <a
              href={org.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline hover:decoration-1 hover:underline-offset-4"
            >
              {org.name}
              <span aria-hidden="true" className="ml-2 font-mono text-xs font-light">
                {'>'}
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            org.name
          )}
        </h4>
        {org.note && <p className="font-mono text-xs font-light leading-relaxed text-pretty">{org.note}</p>}
      </div>

      <ul className="flex flex-col gap-1 font-mono text-sm font-light leading-relaxed md:flex-1">
        {org.people.map((person) => (
          <li key={person.name}>
            {person.name}
            {person.role && <span className="text-muted-foreground">{` — ${person.role}`}</span>}
          </li>
        ))}
      </ul>

      {org.base && (
        <p className="font-mono text-xs font-light md:w-32 md:text-right">{org.base}</p>
      )}
    </li>
  )
}

export function CategorySection({ category }: { category: Category }) {
  return (
    <section
      id={category.id}
      aria-labelledby={`${category.id}-title`}
      className="scroll-mt-6 border-t pb-12 pt-6"
    >
      <div className="flex flex-col gap-3 pb-8 md:flex-row md:items-baseline md:gap-8">
        <h3 id={`${category.id}-title`} className="flex gap-4 text-sm uppercase tracking-wide md:w-2/5">
          <span className="font-mono font-light">{category.number}</span>
          <span>{category.name}</span>
        </h3>
        <p className="font-mono text-sm font-light leading-relaxed md:flex-1">{category.description}</p>
      </div>
      <ul>
        {category.organisations.map((org) => (
          <OrganisationRow key={org.name} org={org} />
        ))}
      </ul>
    </section>
  )
}

export type IndexEntry = { id: string; number: string; name: string; count: number }

export function CategoryIndex({ entries }: { entries: IndexEntry[] }) {
  return (
    <nav aria-label="Categories">
      <ol className="border-b">
        {entries.map((c) => (
          <li key={c.id} className="border-t">
            <a
              href={`#${c.id}`}
              className="group flex items-baseline gap-4 py-3 text-sm uppercase tracking-wide md:gap-8"
            >
              <span className="font-mono font-light">{c.number}</span>
              <span className="flex-1 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                {c.name}
              </span>
              <span className="font-mono text-xs font-light normal-case">
                {`${c.count} ${c.count === 1 ? 'organisation' : 'organisations'}`}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
