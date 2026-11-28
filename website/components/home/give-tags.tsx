import { site } from "@/lib/site"

// Three paper price tags hanging from a string, at slightly different heights.
const tags = [
  { amount: 15, what: "One Anchor kit for one child", drop: "mt-6", rotate: -4 },
  { amount: 75, what: "Five kits for a shelter's intake room", drop: "mt-16", rotate: 3 },
  { amount: 300, what: "Kits plus staff training for a partner clinic", drop: "mt-9", rotate: -2 },
]

export function GiveTags() {
  return (
    <div className="relative">
      {/* the string */}
      <svg aria-hidden viewBox="0 0 1000 60" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-14 w-full">
        <path d="M0 8 C 250 52, 750 52, 1000 8" fill="none" stroke="var(--ink)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <ul className="relative grid gap-6 pt-4 sm:grid-cols-3 sm:gap-10">
        {tags.map((t) => (
          <li key={t.amount} className={`flex flex-col items-center ${t.drop}`}>
            <span aria-hidden className="h-8 w-px bg-ink" />
            <a
              href={site.gofundme}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block w-full max-w-[15rem] px-6 pb-7 pt-10 text-center [filter:drop-shadow(0_8px_10px_color-mix(in_oklab,var(--ink)_22%,transparent))]"
              style={{ transform: `rotate(${t.rotate}deg)` }}
            >
              {/* The tag's shape lives on its own layer so the clip never cuts off the keyboard focus ring. */}
              <span
                aria-hidden
                className="grain absolute inset-0 border-[1.5px] border-ink bg-paper [clip-path:polygon(18%_0,82%_0,100%_14%,100%_100%,0_100%,0_14%)]"
              />
              <span aria-hidden className="absolute left-1/2 top-3 h-3 w-3 -translate-x-1/2 rounded-full border-[1.5px] border-ink bg-paper-deep" />
              <span className="relative block font-display text-6xl">{`$${t.amount}`}</span>
              <span className="relative mt-3 block text-ink-soft">{t.what}</span>
              <span className="relative mt-5 inline-block font-medium text-terracotta">{`Give $${t.amount}`}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
