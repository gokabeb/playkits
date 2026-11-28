import type { Metadata } from "next"
import { kits } from "@/lib/kits"
import { site } from "@/lib/site"
import { PageHeader } from "@/components/ui/page-header"
import { KitPlate } from "@/components/scene/kit-plate"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "The kits | Playkits.org",
  description:
    "Four playkits for children affected by trauma: The Anchor, The Circle, The Facilitator, and The Resilience Pack.",
}

export default function KitsPage() {
  return (
    <main>
      <PageHeader title="Four kits" note="every tool is in there for a reason">
        Each kit has one job: helping a child&apos;s body settle so that play, and then healing, can happen.
        Here is what&apos;s inside each one, and why.
      </PageHeader>

      {kits.map((kit, i) => {
        const flip = i % 2 === 1
        return (
          <section
            key={kit.slug}
            id={kit.slug}
            aria-labelledby={`${kit.slug}-title`}
            className={cn("scroll-mt-24 border-t border-ink/15", flip && "bg-paper-deep")}
          >
            <div className="mx-auto grid max-w-[88rem] gap-12 px-4 py-20 sm:px-8 lg:grid-cols-12">
              <div className={cn("lg:col-span-4", flip && "lg:order-2 lg:col-start-9")}>
                <p className="text-ink-soft">{kit.type}</p>
                <h2 id={`${kit.slug}-title`} className="mt-2 font-display text-5xl leading-[0.95] sm:text-6xl">
                  {kit.name}
                </h2>
                <p className="mt-5 inline-block -rotate-2 border-[1.5px] border-terracotta px-2.5 py-1 font-mono text-terracotta">
                  {`$${kit.price} per kit${kit.priceNote ? `, ${kit.priceNote.replace(" · ", ", ")}` : ""}`}
                </p>
                <p className="mt-6 text-lg leading-relaxed">{kit.summary}</p>
                <dl className="mt-6 space-y-1 text-ink-soft">
                  <div>
                    <dt className="inline">For: </dt>
                    <dd className="inline">{kit.serves}</dd>
                  </div>
                  <div>
                    <dt className="inline">Goal: </dt>
                    <dd className="inline">{kit.goal}</dd>
                  </div>
                </dl>
                <a
                  href={site.gofundme}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="paper-shadow lift mt-8 inline-block rounded-full border-[1.5px] border-ink bg-terracotta px-6 py-2.5 font-medium text-paper"
                >
                  Fund {kit.name}
                </a>
              </div>
              <KitPlate
                kit={kit}
                className={cn("lg:col-span-7", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-6")}
              />
            </div>
          </section>
        )
      })}
    </main>
  )
}
