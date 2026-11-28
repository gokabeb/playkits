import type { Metadata } from "next"
import { PageHeader } from "@/components/ui/page-header"
import { MarginNote } from "@/components/ui/margin-note"
import { StorySpread } from "@/components/home/story-spread"
import { Book } from "@/components/home/book"
import { impact } from "@/lib/impact"

export const metadata: Metadata = {
  title: "About | Playkits.org",
  description:
    "Playkits.org is a volunteer-run 501(c)(3) that designs play-based kits for children affected by trauma.",
}

const linkedin = "https://www.linkedin.com/in/karanguptasf/"

export default function AboutPage() {
  return (
    <main>
      <PageHeader title="A small group, making boxes by hand" note="no offices, no salaries">
        Playkits.org is a volunteer-run nonprofit. We design kits of play tools for children who have been
        through hard things, and we get them into children&apos;s hands through organizations that already
        know them.
      </PageHeader>

      <section aria-labelledby="founder-title" className="border-t border-ink/15">
        <div className="mx-auto grid max-w-[88rem] gap-12 px-4 py-20 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="founder-title" className="font-display text-4xl leading-[1] sm:text-5xl">
              How it started
            </h2>
            <MarginNote className="mt-4" rotate={-2}>
              Karan Gupta, founder
            </MarginNote>
          </div>
          <div className="space-y-5 text-lg leading-relaxed lg:col-span-6 lg:col-start-7">
            <p>
              Karan couldn&apos;t play sports growing up, so his father found another way to spend time with
              him: board games. Catan became their thing.
            </p>
            <p>
              After his father died, those same games became the place Karan could work through a grief he
              didn&apos;t have words for. Later he found the neuroscience that explained what he&apos;d felt:
              play calms the body first, and a calm body is one that can heal.
            </p>
            <blockquote className="border-l-[3px] border-terracotta py-1 pl-5 font-display text-2xl leading-snug">
              &ldquo;Play isn&apos;t just about escaping reality and pretending, but about connecting with it
              differently.&rdquo;
            </blockquote>
            <p>
              Playkits is that idea, packed into a box.{" "}
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className="ink-link">
                Karan on LinkedIn
              </a>
            </p>
          </div>
        </div>
      </section>

      <StorySpread />

      <section aria-labelledby="how-title" className="border-t border-ink/15">
        <div className="mx-auto grid max-w-[88rem] gap-12 px-4 py-20 sm:px-8 lg:grid-cols-12">
          <h2 id="how-title" className="font-display text-4xl leading-[1] sm:text-5xl lg:col-span-4">
            How we work
          </h2>
          <div className="space-y-5 text-lg leading-relaxed lg:col-span-6 lg:col-start-6">
            <p>
              Volunteers design every kit, choosing each tool for what it does for a child&apos;s nervous
              system. Donors pay for the boxes. Partner organizations, from schools to shelters, put them in
              children&apos;s hands and use them alongside the care they already give.
            </p>
            <p>
              {`So far that adds up to ${impact.kitsDelivered}+ kits through ${impact.partnerOrgs}+ partner organizations.`}{" "}
              Nobody is paid, so every dollar goes to the kits. Playkits.org is a registered 501(c)(3), and
              gifts are tax-deductible.
            </p>
          </div>
        </div>
      </section>

      <Book />
    </main>
  )
}
