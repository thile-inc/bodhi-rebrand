import type { Metadata } from 'next'
import Link from 'next/link'
import { CategoryIndex, CategorySection } from '@/components/community-directory'
import { SideNav } from '@/components/side-nav'
import { SiteFooter } from '@/components/site-footer'
import { categories } from '@/lib/community'
import { aiInitiatives } from '@/lib/ai-initiatives'
import { AiInitiativesSection } from '@/components/ai-initiatives'

const AI_ID = 'ai-initiatives'
const AI_NUMBER = String(categories.length + 1).padStart(2, '0')

const indexEntries = [
  ...categories.map((c) => ({ id: c.id, number: c.number, name: c.name, count: c.organisations.length })),
  { id: AI_ID, number: AI_NUMBER, name: 'AI Initiatives', count: aiInitiatives.length },
]

export const metadata: Metadata = {
  title: 'Community - Bodhi Lab',
  description:
    'The Buddhist ecosystem network around Bodhi Lab: creators, institutions and funders, media, teaching lineages, canon engineers, directories and Buddhist AI initiatives.',
}

export default function CommunityPage() {
  return (
    <>
      <SideNav />
      <header className="flex items-baseline justify-between px-4 pt-4 md:px-5">
        <h1 className="text-sm uppercase tracking-wide">Community</h1>
        <Link
          href="/"
          className="hidden font-display text-2xl leading-none hover:underline hover:decoration-1 hover:underline-offset-4 lg:block"
        >
          Bodhi Lab
        </Link>
      </header>

      <main className="px-4 pb-32 pt-16 md:px-5 lg:pt-24">
        <div className="flex flex-col gap-16 lg:ml-[20.2vw]">
          <div className="flex flex-col gap-10">
            <p className="max-w-5xl text-balance text-3xl font-medium uppercase leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
              The oldest science of mind does not work alone.
            </p>
            <p className="max-w-xl font-mono text-sm font-light leading-relaxed">
              Bodhi Lab sits inside a wider ecosystem: creators and canon engineers, monastic institutions and funders,
              journals and teaching lineages. This page is our map of that network — who they are, what they hold, and
              where to find them. Want less, suffer less.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-sm uppercase tracking-wide">Index</h2>
            <CategoryIndex entries={indexEntries} />
          </div>

          <div>
            <h2 className="sr-only">Directory</h2>
            {categories.map((category) => (
              <CategorySection key={category.id} category={category} />
            ))}
            <AiInitiativesSection id={AI_ID} number={AI_NUMBER} />
          </div>

          <section aria-labelledby="community-contact" className="flex flex-col gap-6 border-t pt-6">
            <div className="flex items-baseline justify-between">
              <h2 id="community-contact" className="text-sm uppercase tracking-wide">
                Contact
              </h2>
              <Link href="/#contact" className="font-mono text-xs font-light hover:underline">
                ( Write to us )
              </Link>
            </div>
            <p className="max-w-xl font-mono text-sm font-light leading-relaxed">
              If your organisation belongs on this map, or a detail here is wrong, write to us and we will correct it.
            </p>
            <Link
              href="/#contact"
              className="w-fit border-b pb-1 font-mono text-xs font-light"
            >
              {'Write to us    >'}
            </Link>
            <p className="pt-8 text-sm uppercase tracking-wide">Want less, suffer less.</p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
