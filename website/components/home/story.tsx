import { Photo } from "@/components/ui/photo"
import { photos } from "@/lib/photos"
import { site } from "@/lib/site"

export function Story() {
  return (
    <section aria-labelledby="story-title" className="bg-ink text-white">
      <div className="grid lg:grid-cols-2">
        <Photo photo={photos.catan} className="h-full max-h-[52rem] min-h-80 w-full object-[60%_50%]" />
        <div className="flex flex-col justify-center px-5 py-16 sm:px-12 lg:px-20 lg:py-28">
          <h2 id="story-title" className="title">
            It started with a board game.
          </h2>
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-white/80">
            Karan and his father played Catan together. After his father died, those games helped Karan through a grief he
            didn&apos;t have words for. Playkits is how he passes that on.
          </p>
          <blockquote className="mt-8 max-w-[40ch] text-xl font-medium leading-snug sm:text-2xl">
            &ldquo;Catan wasn&apos;t only about winning or losing — it was about learning, bonding and finding sanctuary
            together.&rdquo;
            <footer className="mt-3 text-base font-normal text-white/70">Karan Gupta, founder, on KQED</footer>
          </blockquote>
          <a href={site.kqed} target="_blank" rel="noopener noreferrer" className="text-link mt-8 self-start text-lg hover:decoration-white">
            Read the KQED essay
          </a>
        </div>
      </div>
    </section>
  )
}
