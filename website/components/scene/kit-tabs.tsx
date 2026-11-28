"use client"

import { kits, type KitSlug } from "@/lib/kits"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

// Four paper index tabs, one per kit. The selected kit's price and audience sit under them.
export function KitTabs({
  value,
  onChange,
  className,
}: {
  value: KitSlug
  onChange: (slug: KitSlug) => void
  className?: string
}) {
  const kit = kits.find((k) => k.slug === value)!
  return (
    <div className={cn("max-w-md", className)}>
      <div role="tablist" aria-label="Choose a kit" className="flex flex-wrap items-end gap-1.5">
        {kits.map((k, i) => {
          const selected = k.slug === value
          return (
            <button
              key={k.slug}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-label={k.name}
              onClick={() => onChange(k.slug)}
              className={cn(
                "rounded-t-md border-[1.5px] border-b-0 border-ink px-2.5 font-display text-[14px] lg:text-[15px] transition-[padding,background-color] duration-500 ease-paper",
                selected ? "bg-paper pb-2.5 pt-2" : "bg-paper-deep pb-1.5 pt-1.5 hover:bg-[#f3e2bd]",
              )}
              style={{ transform: `rotate(${[-1, 0.5, -0.5, 1][i]}deg)` }}
            >
              {k.name.replace(/^The /, "").replace(/ Pack$/, "")}
            </button>
          )
        })}
      </div>
      <div
        role="tabpanel"
        className="grain paper-shadow relative -mt-px rounded-b-md rounded-tr-md border-[1.5px] border-ink bg-paper p-4"
      >
        <p className="font-mono text-sm text-terracotta">
          ${kit.price} per kit{kit.priceNote ? `, ${kit.priceNote.replace(" · ", ", ")}` : ""}
        </p>
        <p className="mt-1 text-[15px] text-ink-soft">
          {kit.type} for {kit.serves.charAt(0).toLowerCase() + kit.serves.slice(1)}. {kit.goal}.
        </p>
        <a
          href={site.gofundme}
          target="_blank"
          rel="noopener noreferrer"
          className="ink-link mt-3 inline-block font-medium"
        >
          Fund {kit.name}
        </a>
      </div>
    </div>
  )
}
