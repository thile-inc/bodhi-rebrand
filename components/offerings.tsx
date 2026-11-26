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
          <article key={item.title} className={`flex flex-col gap-4 ${layout[i]}`}>
            <div className={`relative w-full overflow-hidden bg-muted ${ratios[i]}`}>
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 100vw"
                className="object-cover grayscale transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-sm">{item.title}</h3>
              <span className="font-mono text-xs font-light tracking-widest">{item.tag}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
