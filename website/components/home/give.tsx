import Link from "next/link"
import { Photo } from "@/components/ui/photo"
import { photos } from "@/lib/photos"

export function Give() {
  return (
    <section aria-labelledby="give-title">
      <Photo photo={photos.yard} className="h-[50vh] min-h-72 w-full object-[50%_35%] sm:h-[80vh]" />
      <div className="wrap py-16 text-center sm:py-24">
        <h2 id="give-title" className="title">
          Put a kit in a child&apos;s hands.
        </h2>
        <p className="mx-auto mt-5 max-w-[46ch] text-lg leading-relaxed text-ink-soft">
          $15 covers one child. $75 covers five. Playkits.org is a 501(c)(3), so your gift is tax-deductible.
        </p>
        <Link href="/give" className="btn btn-sun mt-8">
          Give a kit
        </Link>
      </div>
    </section>
  )
}
