import Link from "next/link"
import { nav, give } from "@/lib/nav"
import { site } from "@/lib/site"
import { MarginNote } from "@/components/ui/margin-note"

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="torn-top relative mt-24 bg-ink pt-20 text-paper">
      <div className="mx-auto grid max-w-[88rem] gap-12 px-4 pb-10 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-display text-4xl leading-tight sm:text-5xl">Healing, through play.</p>
          <p className="mt-5 max-w-sm text-paper/70">
            Playkits.org is a volunteer-run 501(c)(3) nonprofit. Donations are tax-deductible, and every
            dollar goes to kits.
          </p>
          <MarginNote className="mt-8 text-2xl text-ochre" rotate={-3}>
            made by volunteers, by hand.
          </MarginNote>
        </div>

        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <ul className="space-y-2 font-display text-xl">
            {[...nav, give].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-ochre">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-2 md:col-span-3">
          <a href={`mailto:${site.email}`} className="block hover:text-ochre">
            Write to us
          </a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="block hover:text-ochre">
            Instagram
          </a>
          <a href={site.gofundme} target="_blank" rel="noopener noreferrer" className="block hover:text-ochre">
            GoFundMe
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-[88rem] border-t border-paper/15 px-4 py-6 text-sm text-paper/50 sm:px-8">
        © {year} Playkits.org
      </div>
    </footer>
  )
}
