import type { Metadata } from "next"
import { PageHeader } from "@/components/ui/page-header"
import { PartnerInquiry } from "@/components/home/partner-inquiry"

export const metadata: Metadata = {
  title: "Partners | Playkits.org",
  description:
    "Schools, foster care agencies, shelters and humanitarian groups partner with Playkits to bring play-based regulation tools to the children they serve.",
}

const partnerTypes = [
  { name: "Schools", body: "Counselors and teachers use the kits in calm corners and small groups." },
  { name: "Foster care", body: "A kit that is a child's own, to keep through placements and transitions." },
  { name: "Shelters", body: "Something steady and quiet for children in a place that is neither." },
  { name: "Humanitarian", body: "Wordless tools that work across languages, for families in crisis." },
]

// A real sequence, so it is numbered.
const steps = [
  { name: "Discovery call", body: "We learn who you serve, what your staff already do, and where play could help." },
  { name: "Choosing kits", body: "Together we pick the kits that fit your children's ages and your setting." },
  { name: "Staff training", body: "Your frontline staff learn what each tool is for and how to introduce it." },
  { name: "Ongoing support", body: "A check-in call every quarter for the first year, and new kits as you need them." },
]

export default function PartnersPage() {
  return (
    <main>
      <PageHeader title="We work through people children already trust" note="that's you">
        Playkits doesn&apos;t go into homes or classrooms on its own. We partner with organizations that know
        the children they serve, and we give them the tools and the training.
      </PageHeader>

      <section aria-labelledby="who-title" className="border-t border-ink/15">
        <div className="mx-auto max-w-[88rem] px-4 py-20 sm:px-8">
          <h2 id="who-title" className="font-display text-4xl leading-[1] sm:text-5xl">
            Who we partner with
          </h2>
          <dl className="mt-12 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {partnerTypes.map((p, i) => (
              <div key={p.name} className={i % 2 === 1 ? "sm:mt-10" : undefined}>
                <dt className="font-display text-3xl">{p.name}</dt>
                <dd className="mt-2 max-w-[38ch] text-lg text-ink-soft">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="steps-title" className="bg-paper-deep">
        <div className="mx-auto max-w-[88rem] px-4 py-20 sm:px-8">
          <h2 id="steps-title" className="font-display text-4xl leading-[1] sm:text-5xl">
            How a partnership goes
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.name} className="relative border-t-[1.5px] border-ink pt-5">
                <span aria-hidden className="font-hand text-4xl text-terracotta">
                  {i + 1}
                </span>
                <h3 className="mt-1 font-display text-2xl">{s.name}</h3>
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
