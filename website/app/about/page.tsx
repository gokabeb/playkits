import type { Metadata } from "next"
import { PageHeader } from "@/components/ui/page-header"
import { photos } from "@/lib/photos"
import { site } from "@/lib/site"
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
      <PageHeader title="Volunteers, making boxes of play" photo={photos.catan} photoClassName="h-auto min-h-0 aspect-[4/3] sm:h-auto sm:aspect-[16/10] object-[50%_15%]">
        Playkits.org is a volunteer-run nonprofit. We design kits of play tools for children who have been
        through hard things, and we get them into children&apos;s hands through organizations that already
        know them.
      </PageHeader>

      <section aria-labelledby="founder-title">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="founder-title" className="title">
              Karan Gupta, founder
            </h2>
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
            <blockquote className="py-2 text-2xl font-semibold leading-snug tracking-tight">
              &ldquo;Play isn&apos;t just about escaping reality and pretending, but about connecting with it
              differently.&rdquo;
            </blockquote>
            <p>
              Playkits is that idea, packed into a box. You can{" "}
              <a href={site.kqed} target="_blank" rel="noopener noreferrer" className="text-link">
                read Karan&apos;s KQED essay
              </a>{" "}
              or{" "}
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-link">
                find Karan on LinkedIn
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="how-title" className="bg-sky">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12">
          <h2 id="how-title" className="title lg:col-span-4">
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
