import type { Metadata } from "next"
import Link from "next/link"
import { PageHeader } from "@/components/ui/page-header"
import { GiveTags } from "@/components/home/give-tags"
import { kits } from "@/lib/kits"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Give | Playkits.org",
  description: "Fund a Playkit for a child. 100% of donations go to kits; Playkits.org is a 501(c)(3).",
}

export default function GivePage() {
  return (
    <main className="pb-10">
      <PageHeader title="Put a box in a child's hands" note="every dollar, a tool">
        100% of what you give goes to kits. Nobody at Playkits is paid, and gifts are tax-deductible because
        Playkits.org is a 501(c)(3).
      </PageHeader>

      <section aria-label="Ways to give" className="mx-auto max-w-[72rem] px-4 pb-20 sm:px-8">
        <GiveTags />
      </section>

      <section aria-labelledby="costs-title" className="border-t border-ink/15">
        <div className="mx-auto grid max-w-[88rem] gap-12 px-4 py-20 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="costs-title" className="font-display text-4xl leading-[1] sm:text-5xl">
              What funds a kit
            </h2>
            <p className="mt-5 text-lg text-ink-soft">
              The suggested gift to fund one of each kit. <Link href="/kits" className="ink-link">See what&apos;s inside</Link>.
            </p>
          </div>
          <dl className="divide-y divide-ink/15 border-y border-ink/15 lg:col-span-7 lg:col-start-6">
            {kits.map((k) => (
              <div key={k.slug} className="flex items-baseline justify-between gap-6 py-5">
                <dt>
                  <span className="font-display text-2xl">{k.name}</span>
                  <span className="block text-ink-soft">{k.serves}</span>
                </dt>
                <dd className="shrink-0 text-right font-mono text-lg">
                  {`$${k.price}`}
                  {k.priceNote && <span className="block text-sm text-ink-soft">{k.priceNote.replace(" · ", ", ")}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <p className="mx-auto max-w-[52ch] px-4 text-center text-lg text-ink-soft">
        Gifts go through our{" "}
        <a href={site.gofundme} target="_blank" rel="noopener noreferrer" className="ink-link">
          GoFundMe
        </a>
        .
      </p>
    </main>
  )
}
