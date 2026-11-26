import Image from 'next/image'

export function Hero() {
  return (
    <section aria-label="Introduction" className="px-4 pb-20 pt-10 md:px-5 lg:-mt-[1.5vw] lg:pb-24 lg:pt-0">
      <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
        <div className="rise flex flex-col gap-3 lg:ml-[20.2vw] lg:mt-[12.5vw] lg:w-[16.5vw]">
          <div className="relative aspect-[238/267] w-2/3 bg-card md:w-1/3 lg:w-full">
            <Image
              src="/images/want-less.jpg"
              alt="Silhouette of a seated Buddha above the words want less, suffer less"
              fill
              sizes="(min-width: 1024px) 17vw, 66vw"
              className="object-contain mix-blend-multiply"
            />
          </div>
          <a
            href="#buddhism-ai"
            className="flex w-fit items-center gap-6 border-b pb-1.5 font-mono text-xs font-light tracking-wide"
          >
            Explore Buddhism x AI <span aria-hidden="true">&gt;</span>
          </a>
        </div>

        <figure
          className="rise flex flex-col gap-3 lg:mt-[1vw] lg:w-[34vw]"
          style={{ animationDelay: '180ms' }}
        >
          <div className="relative aspect-[490/547] w-full overflow-hidden">
            <Image
              src="/images/fog-buddha.jpg"
              alt="Giant Buddha statue with a raised hand, dissolving into thick fog"
              fill
              priority
              sizes="(min-width: 1024px) 34vw, 100vw"
              className="object-cover object-[40%_center]"
            />
          </div>
          <figcaption className="flex gap-9 text-sm">
            <span>A Quiet Mind</span>
            <span>Meets</span>
            <span>A New Intelligence</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
