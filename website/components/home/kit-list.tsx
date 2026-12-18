import Link from "next/link"
import { kits } from "@/lib/kits"

export function KitList() {
  return (
    <section aria-labelledby="kits-title" className="wrap grid gap-10 py-20 sm:py-32 lg:grid-cols-12">
      <h2 id="kits-title" className="title lg:col-span-4">
        One kit for each setting
      </h2>
      <ul className="lg:col-span-7 lg:col-start-6">
        {kits.map((kit) => (
          <li key={kit.slug} className="border-t border-ink/15 last:border-b">
            <Link href={`/kits#${kit.slug}`} className="group grid grid-cols-[1fr_auto] gap-x-6 py-6">
              <span className="text-2xl font-semibold tracking-tight decoration-sun decoration-2 underline-offset-[6px] group-hover:underline">
                {kit.name}
              </span>
              <span className="text-2xl font-semibold tracking-tight">{`$${kit.price}`}</span>
              <span className="mt-1 text-lg text-ink-soft">{kit.serves}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
