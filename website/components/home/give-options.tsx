import { site } from "@/lib/site"

const options = [
  { amount: 15, what: "One Anchor kit for one child" },
  { amount: 75, what: "Five kits for a shelter's intake room" },
  { amount: 300, what: "Kits plus staff training for a partner clinic" },
]

export function GiveOptions() {
  return (
    <ul className="divide-y divide-ink/15 border-y border-ink/15">
      {options.map((o) => (
        <li key={o.amount} className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6">
          <span className="w-32 text-5xl font-semibold tracking-[-0.04em]">{`$${o.amount}`}</span>
          <span className="order-last basis-full text-lg leading-snug sm:order-none sm:flex-1 sm:basis-0">{o.what}</span>
          <a href={site.gofundme} target="_blank" rel="noopener noreferrer" className="btn btn-sun">
            {`Give $${o.amount}`}
          </a>
        </li>
      ))}
    </ul>
  )
}
