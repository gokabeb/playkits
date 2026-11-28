import { site } from "@/lib/site"
import { BookCover } from "./book-cover"
import { MarginNote } from "@/components/ui/margin-note"

export function Book() {
  return (
    <section aria-labelledby="book-title" className="bg-paper-deep">
      <div className="mx-auto grid max-w-[88rem] items-center gap-14 px-4 py-24 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-6 md:col-start-2">
          <MarginNote rotate={-2}>further reading</MarginNote>
          <h2 id="book-title" className="mt-3 font-display text-5xl leading-[0.95] sm:text-6xl">
            Come Play With Me
          </h2>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-ink-soft">
            A book by Karan Gupta, founder of Playkits, about play and why it matters.
          </p>
          <a
            href={site.amazon}
            target="_blank"
            rel="noopener noreferrer"
            className="ink-link mt-8 inline-block text-lg font-medium"
          >
            Find it on Amazon
          </a>
        </div>
        <div className="flex justify-center md:col-span-4 md:col-start-9">
          <BookCover className="paper-shadow w-56 rotate-3 sm:w-64" />
        </div>
      </div>
    </section>
  )
}
