import Image from 'next/image'
import { offerings } from '@/lib/site'

const layout = [
  'lg:w-[24.3vw] lg:self-start',
  'lg:w-[19.5vw] lg:self-start lg:-mt-0 lg:ml-[1vw]',
  'lg:w-[24.3vw] lg:self-end lg:ml-auto lg:mt-[16vw]',
]

const ratios = ['aspect-[350/437]', 'aspect-[280/347]', 'aspect-[350/437]']

export function Offerings() {
  return (
    <section id="buddhism-ai" aria-labelledby="buddhism-ai-title" className="scroll-mt-6">
      <div className="border-t px-4 py-4 md:px-5">
        <h2
          id="buddhism-ai-title"
          className="text-pretty text-base uppercase tracking-wide [word-spacing:0.35em] md:text-lg"
        >
          Buddhism x AI — Ancient wisdom for an age of thinking machines.
        </h2>
      </div>

      <div className="flex flex-col gap-14 px-4 pb-28 pt-16 md:px-5 lg:flex-row lg:flex-wrap lg:gap-0 lg:pt-28">
        {offerings.map((item, i) => (
          <article key={item.title} className={`${layout[i]}`}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-4 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4"
            >
              <div className={`relative w-full overflow-hidden bg-muted ${ratios[i]}`}>
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 100vw"
                  className="object-cover grayscale transition-[transform,filter] duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              </div>
              <div className="flex items-baseline justify-between gap-4 font-mono text-xs font-light tracking-widest">
                <span>{item.tag}</span>
                <time>{item.date}</time>
              </div>
              <h3 className="text-pretty text-sm leading-relaxed group-hover:underline group-hover:underline-offset-4">
                {item.title}
                <span className="sr-only"> (opens on Substack in a new tab)</span>
              </h3>
              <p className="text-pretty font-mono text-xs leading-relaxed text-muted-foreground">{item.subtitle}</p>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
