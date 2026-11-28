import { site } from "@/lib/site"
import { Tape } from "@/components/ui/tape"

// The origin story, laid out like a magazine spread: a taped-in snapshot and a pull-quote.
export function StorySpread() {
  return (
    <section aria-labelledby="story-title" className="mx-auto max-w-[88rem] px-4 py-28 sm:px-8">
      <div className="grid items-center gap-14 lg:grid-cols-12">
        <figure className="relative mx-auto w-full max-w-md lg:col-span-5 lg:mx-0">
          <div className="paper-shadow relative -rotate-3 bg-paper p-3 pb-14">
            <img
              src="/karan-playing-catan.png"
              alt="Karan playing Catan, the board game that started Playkits"
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="absolute bottom-3 left-4 font-hand text-xl text-ink-soft">
              where it started: Catan
            </figcaption>
          </div>
          <Tape className="-top-3 left-1/2 -translate-x-1/2" rotate={-3} />
        </figure>

        <div className="lg:col-span-6 lg:col-start-7">
          <h2 id="story-title" className="max-w-[18ch] text-lg text-ink-soft">
            Before Playkits was a box, it was a board game.
          </h2>
          <blockquote className="mt-6">
            <p className="font-display text-[clamp(2rem,4vw,3.5rem)] italic leading-[1.08]">
              &ldquo;Catan wasn&apos;t only about winning or losing — it was about learning, bonding and finding
              sanctuary together.&rdquo;
            </p>
            <footer className="mt-6 text-ink-soft">
              Karan Gupta, founder, in a KQED Perspectives essay
            </footer>
          </blockquote>
          <a
            href={site.kqed}
            target="_blank"
            rel="noopener noreferrer"
            className="ink-link mt-8 inline-block text-lg font-medium"
          >
            Read the essay on KQED
          </a>
        </div>
      </div>
    </section>
  )
}
