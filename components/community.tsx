import { journal } from '@/lib/site'

export function Community() {
  return (
    <section
      id="community"
      aria-labelledby="community-title"
      className="scroll-mt-0 bg-earth text-earth-foreground"
    >
      <div className="flex">
        <div className="flex-1 px-4 pb-24 pt-16 md:px-5 lg:pl-[22.5vw] lg:pr-[6.5vw] lg:pt-28">
          <h2 id="community-title" className="mb-10 text-sm uppercase tracking-wide">
            Community
          </h2>
          <div className="grid gap-12 md:grid-cols-3 md:gap-[2.1vw]">
            {journal.map((post) => (
              <article key={post.title} className="flex flex-col gap-6">
                <div
                  role="img"
                  aria-label="Detail from a collage of Buddha sculptures"
                  className="aspect-[280/322] w-full bg-[url('/images/collage.jpg')] bg-[length:240%] bg-no-repeat grayscale"
                  style={{ backgroundPosition: post.position }}
                />
                <div className="flex flex-col gap-6">
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="pl-4">( {post.tag} )</span>
                    <time className="font-mono text-xs font-light">{post.date}</time>
                  </div>
                  <h3 className="text-pretty text-sm uppercase leading-relaxed">{post.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="hidden w-[8.5vw] border-l border-earth-foreground lg:block" />
      </div>
    </section>
  )
}
