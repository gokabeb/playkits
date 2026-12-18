import Link from "next/link"

export function PartnerBand() {
  return (
    <section aria-labelledby="partner-title" className="bg-sky py-20 sm:py-28">
      <div className="wrap flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <div>
          <h2 id="partner-title" className="title max-w-[18ch]">
            Do you work with children?
          </h2>
          <p className="mt-5 max-w-[50ch] text-lg leading-relaxed">
            We give schools, shelters, clinics and foster care agencies the kits, train their staff, and check in every
            quarter for the first year.
          </p>
        </div>
        <Link href="/partners" className="btn btn-ink shrink-0">
          Partner with us
        </Link>
      </div>
    </section>
  )
}
