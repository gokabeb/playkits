import { site } from "@/lib/site"
import { BookCover } from "./book-cover"

export function Book() {
  return (
    <section aria-labelledby="book-title" className="wrap grid items-center gap-12 py-24 sm:py-32 md:grid-cols-2">
      <div className="flex justify-center rounded-lg bg-sky py-14 md:order-2">
        <BookCover className="w-52 shadow-2xl shadow-ink/30 sm:w-60" />
      </div>
      <div>
        <h2 id="book-title" className="title">
          Come Play With Me
        </h2>
        <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-ink-soft">
          A book by Karan Gupta, founder of Playkits, about play and why it matters.
        </p>
        <a href={site.amazon} target="_blank" rel="noopener noreferrer" className="text-link mt-7 inline-block text-lg">
          Find it on Amazon
        </a>
      </div>
    </section>
  )
}
