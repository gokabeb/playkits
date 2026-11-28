import { impact } from "@/lib/impact"
import { CountUp } from "@/components/ui/count-up"
import { MarginNote } from "@/components/ui/margin-note"

// What we've done, set like the pages of an account book.
const rows = [
  {
    figure: <CountUp end={impact.kitsDelivered} suffix="+" />,
    label: "playkits delivered to children",
    note: "and counting",
    big: true,
  },
  { figure: <CountUp end={impact.partnerOrgs} suffix="+" />, label: "partner organizations using them" },
  { figure: <CountUp end={100} suffix="%" />, label: "of every donation spent on kits" },
  { figure: <span>{"$0"}</span>, label: "in salaries or overhead. We're all volunteers." },
]

export function ImpactLedger() {
  return (
    <section aria-labelledby="ledger-title" className="torn-top relative bg-ink pb-24 pt-28 text-paper">
      <div className="mx-auto grid max-w-[88rem] gap-14 px-4 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="ledger-title" className="font-display text-5xl leading-[0.95] sm:text-6xl">
            So far
          </h2>
          <p className="mt-6 max-w-[34ch] text-lg leading-relaxed text-paper/70">
            These are real counts, and we update them as kits go out. Here is where things stand.
          </p>
        </div>

        <dl className="lg:col-span-7 lg:col-start-6">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-[minmax(6.5rem,auto)_1fr] items-baseline gap-x-6 border-t border-paper/20 py-6 last:border-b sm:grid-cols-[13.5rem_1fr]"
            >
              <dd
                className={
                  row.big
                    ? "font-display text-6xl leading-none text-ochre sm:text-8xl"
                    : "font-display text-5xl leading-none sm:text-6xl"
                }
              >
                {row.figure}
              </dd>
              <dt className="text-lg text-paper/80">
                {row.label}
                {row.note && (
                  <MarginNote className="mt-1 text-2xl text-ochre" rotate={-4}>
                    {row.note}
                  </MarginNote>
                )}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
