import type { Metadata } from "next"
import { kits } from "@/lib/kits"
import { kitPhotos } from "@/lib/kit-photos"
import { site } from "@/lib/site"
import { PageHeader } from "@/components/ui/page-header"
import { Photo } from "@/components/ui/photo"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "The kits | Playkits.org",
  description:
    "Four playkits for children affected by trauma: The Anchor, The Circle, The Facilitator, and The Resilience Pack.",
}

export default function KitsPage() {
  return (
    <main className="pb-16">
      <PageHeader title="What's in the box">
        Each kit has one job: helping a child&apos;s body settle so that play, and then healing, can happen.
      </PageHeader>

      {kits.map((kit, i) => (
        <section
          key={kit.slug}
          id={kit.slug}
          aria-labelledby={`${kit.slug}-title`}
          className="wrap grid scroll-mt-20 gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-20"
        >
          <div className={cn(i % 2 === 1 && "lg:order-2")}>
            <Photo
              photo={kitPhotos[kit.slug]}
              eager={i === 0}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/3] w-full rounded-lg lg:sticky lg:top-24 lg:aspect-[4/5]"
            />
          </div>
          <div className="lg:py-8">
            <h2 id={`${kit.slug}-title`} className="title">
              {kit.name}
            </h2>
            <p className="mt-5 max-w-[46ch] text-xl leading-relaxed">{kit.summary}</p>
            <p className="mt-4 text-lg text-ink-soft">{kit.serves}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={site.gofundme} target="_blank" rel="noopener noreferrer" className="btn btn-sun">
                {`Fund one for $${kit.price}`}
              </a>
              {kit.priceNote && <span className="text-ink-soft">{kit.priceNote.replace(" · ", ", ")}</span>}
            </div>
            <h3 className="mt-12 text-lg font-semibold">What&apos;s inside</h3>
            <ul className="mt-3 divide-y divide-ink/15 border-t border-ink/15">
              {kit.tools.map((tool) => (
                <li key={tool.id} className="py-4">
                  <p className="text-lg font-medium">{tool.name}</p>
                  {tool.note && <p className="mt-1 max-w-[56ch] leading-relaxed text-ink-soft">{tool.note}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </main>
  )
}
