import Link from "next/link"
import { nav, give } from "@/lib/nav"
import { site } from "@/lib/site"

const link = "inline-block py-1.5 text-white/75 hover:text-white"

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-12 py-16 sm:py-20 md:grid-cols-12">
        <div className="md:col-span-6">
          <a href={site.url} className="text-3xl font-semibold tracking-tight hover:text-sun sm:text-4xl">
            www.playkits.org
          </a>
          <p className="mt-4 max-w-[42ch] leading-relaxed text-white/75">
            Playkits.org is a volunteer-run 501(c)(3) nonprofit. Donations are tax-deductible, and every dollar goes to
            kits.
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <ul>
            {[...nav, give].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="md:col-span-3">
          <li>
            <a href={`mailto:${site.email}`} className={link}>
              Email us
            </a>
          </li>
          <li>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={link}>
              Instagram
            </a>
          </li>
          <li>
            <a href={site.gofundme} target="_blank" rel="noopener noreferrer" className={link}>
              GoFundMe
            </a>
          </li>
        </ul>
      </div>
      <div className="wrap flex flex-col gap-2 pb-10 text-sm text-white/65 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Playkits.org</p>
        <p>Photos of children playing are stock images, not children we serve.</p>
      </div>
    </footer>
  )
}
