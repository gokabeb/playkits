import { impact } from "@/lib/impact"

/** One sentence instead of a row of counters. */
export function Impact() {
  return (
    <section aria-label="Our impact so far" className="bg-sun py-24 sm:py-32">
      <div className="wrap">
        <p className="max-w-[21ch] text-[clamp(2.25rem,6vw,5rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
          {`${impact.kitsDelivered}+ kits delivered through ${impact.partnerOrgs}+ partner organizations. $0 spent on salaries.`}
        </p>
        <p className="mt-8 max-w-[46ch] text-xl leading-relaxed">
          Everyone at Playkits is a volunteer, so 100% of every donation goes to kits.
        </p>
      </div>
    </section>
  )
}
