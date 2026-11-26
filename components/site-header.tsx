export function Enso() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/enso-ink.png"
      alt=""
      className="mx-[0.02em] inline-block h-[0.7em] w-[0.7em] align-baseline"
    />
  )
}

function Wordmark({ word, slant, enso }: { word: string; slant?: number; enso?: number }) {
  return (
    <span aria-hidden="true">
      {word.split('').map((letter, i) =>
        i === enso ? (
          <Enso key={i} />
        ) : (
          <span
            key={i}
            className={i === slant ? 'inline-block origin-bottom -skew-x-[18deg]' : undefined}
          >
            {letter}
          </span>
        ),
      )}
    </span>
  )
}

const taglineClass = 'font-sans text-[11px] uppercase leading-none tracking-wide md:text-xs'

export function SiteHeader() {
  return (
    <header id="home" className="relative px-4 pt-3 md:px-5">
      <a href="#home" className="block w-fit md:w-auto" aria-label="Bodhi Lab — We are here and now. Home">
        {/* Mobile: compact stacked wordmark */}
        <div className="flex flex-col gap-2 md:hidden">
          <div className="flex items-end gap-6 font-display text-[16vw] leading-[0.8]">
            <Wordmark word="BODHI" enso={1} />
            <Wordmark word="LAB" slant={1} />
          </div>
          <div className={`flex gap-6 ${taglineClass}`} aria-hidden="true">
            <span>We are</span>
            <span>Here</span>
            <span>And now</span>
          </div>
        </div>

        {/* Desktop: mirrors the spread-out editorial wordmark */}
        <div className="relative hidden h-[6.6vw] md:block" aria-hidden="true">
          <span className="absolute left-0 top-0 font-display text-[7.4vw] leading-[0.82]">
            <Wordmark word="BODHI" enso={1} />
          </span>
          <span className="absolute left-[34.1vw] top-0 font-display text-[7.4vw] leading-[0.82]">
            <Wordmark word="LAB" slant={1} />
          </span>
          <span className={`absolute bottom-0 left-[27.1vw] ${taglineClass}`}>We are</span>
          <span className={`absolute bottom-0 left-[34.1vw] ${taglineClass}`}>Here</span>
          <span className={`absolute bottom-0 left-[47.1vw] ${taglineClass}`}>And now</span>
        </div>
      </a>
    </header>
  )
}
