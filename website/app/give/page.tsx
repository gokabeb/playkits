import type { Metadata } from "next"
import Link from "next/link"
import { PageHeader } from "@/components/ui/page-header"
import { GiveOptions } from "@/components/home/give-options"
import { kits } from "@/lib/kits"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Give | Playkits.org",
  description: "Fund a Playkit for a child. 100% of donations go to kits; Playkits.org is a 501(c)(3).",
}

export default function GivePage() {
  return (
    <main>
      <PageHeader title="Put a box in a child's hands">
        100% of what you give goes to kits. Nobody at Playkits is paid, and gifts are tax-deductible because
        Playkits.org is a 501(c)(3). The buttons below open our{" "}
        <a href={site.gofundme} target="_blank" rel="noopener noreferrer" className="text-link text-ink">
          GoFundMe page
        </a>
        , where you&apos;ll enter the amount and pay.
      </PageHeader>

      <section aria-label="Ways to give" className="wrap pb-24">
        <GiveOptions />
      </section>

      <section aria-labelledby="costs-title" className="bg-sky">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="costs-title" className="title">
              What funds a kit
            </h2>
            <p className="mt-5 text-lg text-ink-soft">
              The suggested gift to fund one of each kit. <Link href="/kits" className="text-link">See what&apos;s inside</Link>.
            </p>
          </div>
          <dl className="divide-y divide-ink/15 border-y border-ink/15 lg:col-span-7 lg:col-start-6">
            {kits.map((k) => (
              <div key={k.slug} className="flex items-baseline justify-between gap-6 py-5">
                <dt>
                  <span className="text-xl font-semibold">{k.name}</span>
                  <span className="block text-ink-soft">{k.serves}</span>
                </dt>
                <dd className="shrink-0 text-right text-xl font-semibold">
                  {`$${k.price}`}
                  {k.priceNote && <span className="block text-sm font-normal text-ink-soft">{k.priceNote.replace(" · ", ", ")}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  )
}
