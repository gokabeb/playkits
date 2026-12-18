import type { Metadata } from "next"
import { PageHeader } from "@/components/ui/page-header"
import { photos } from "@/lib/photos"
import { PartnerInquiry } from "@/components/home/partner-inquiry"

export const metadata: Metadata = {
  title: "Partners | Playkits.org",
  description:
    "Schools, foster care agencies, shelters and humanitarian groups partner with Playkits to bring play-based regulation tools to the children they serve.",
}

const partnerTypes = [
  { name: "Schools", body: "Trauma-informed play tools for the classroom." },
  { name: "Foster care", body: "Tools for children in transition." },
  { name: "Shelters", body: "Something steady and quiet for children in a place that is neither." },
  { name: "Humanitarian", body: "Wordless tools that work across languages, for families in crisis." },
]

// A real sequence, so it is numbered.
const steps = [
  { name: "Discovery call", body: "We learn who you serve, what your staff already do, and where play could help." },
  { name: "Choosing kits", body: "Together we pick the kits that fit your children's ages and your setting." },
  { name: "Staff training", body: "Your frontline staff learn what each tool is for and how to introduce it." },
  { name: "Ongoing support", body: "A check-in call every quarter for the first year." },
]

export default function PartnersPage() {
  return (
    <main>
      <PageHeader title="We work through people children already trust" photo={photos.adultAndChild}>
        Playkits doesn&apos;t go into homes or classrooms on its own. We partner with organizations that know
        the children they serve, and we give them the tools and the training.
      </PageHeader>

      <section aria-labelledby="who-title">
        <div className="wrap py-20">
          <h2 id="who-title" className="title">
            Who we partner with
          </h2>
          <dl className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {partnerTypes.map((p) => (
              <div key={p.name}>
                <dt className="text-2xl font-semibold tracking-tight">{p.name}</dt>
                <dd className="mt-2 max-w-[38ch] text-lg text-ink-soft">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="steps-title" className="bg-sky">
        <div className="wrap py-20">
          <h2 id="steps-title" className="title">
            How a partnership goes
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.name}>
                <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full bg-ink font-semibold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight">{s.name}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PartnerInquiry />
    </main>
  )
}
