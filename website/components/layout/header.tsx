import Link from "next/link"
import { PillMenu } from "./pill-menu"

export function Header() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-[88rem] items-start justify-between px-4 pt-4 sm:px-8 sm:pt-6">
        <Link
          href="/"
          aria-label="Playkits.org home"
          className="paper-shadow lift pointer-events-auto flex items-center gap-2.5 rounded-full border-[1.5px] border-ink bg-paper py-1.5 pl-1.5 pr-5"
        >
          <img src="/playkitslogo.svg" alt="" className="h-10 w-10 rounded-full" />
          <span className="font-display text-xl">Playkits</span>
        </Link>
        <div className="pointer-events-auto">
          <PillMenu />
        </div>
      </div>
    </header>
  )
}
