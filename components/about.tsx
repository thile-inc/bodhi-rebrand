import { ContactForm } from '@/components/contact-form'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-6 px-4 pb-32 pt-20 md:px-5 lg:pt-32">
      <div className="flex flex-col gap-16 lg:ml-[20.2vw] lg:flex-row lg:gap-[6vw]">
        <div className="flex flex-col gap-8 lg:w-[34vw]">
          <h2 id="about-title" className="text-sm uppercase tracking-wide">
            About
          </h2>
          <p className="text-balance text-2xl uppercase leading-snug tracking-tight md:text-3xl">
            We are here and now — a lab where the oldest science of mind meets the newest kind of mind.
          </p>
          <div className="flex flex-col gap-5 font-mono text-sm font-light leading-relaxed lg:w-[30vw]">
            <p>
              Bodhi Lab gathers practitioners, researchers, and builders who believe that how we design intelligent
              systems is, at heart, a question of attention, intention, and care.
            </p>
            <p>
              Through sitting practice, open dialogues, and small experiments, we ask what the Dharma can teach us about
              technology — and what technology might reveal about the Dharma. Want less, suffer less.
            </p>
          </div>
        </div>

        <div id="contact" className="flex scroll-mt-6 flex-col gap-8 lg:mt-[4.5rem] lg:w-[28vw]">
          <div className="flex items-baseline justify-between">
            <h3 className="text-sm uppercase tracking-wide">Contact</h3>
            <span className="font-mono text-xs font-light">( Write to us )</span>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
