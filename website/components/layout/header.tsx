"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { nav, give } from "@/lib/nav"

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/95 text-ink backdrop-blur-md">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label="Playkits.org home" className="flex items-center gap-3">
          <img src="/playkitslogo.svg" alt="" className="h-10 w-10 rounded-full bg-white object-cover" />
          <span className="text-xl font-bold tracking-tight">Playkits</span>
        </Link>

        <div className="flex items-center gap-2 lg:gap-8">
          <nav aria-label="Main" className="hidden gap-8 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="py-2 font-medium decoration-sun decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href={give.href} className="btn btn-sun min-h-11">
            {give.label}
          </Link>
          <button
            ref={button}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
            className="-mr-3 flex h-12 w-12 items-center justify-center lg:hidden"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16"} />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="site-menu" aria-label="Site" className="wrap h-[calc(100dvh-4.5rem)] overflow-y-auto bg-white pt-6 lg:hidden">
          {[...nav, give].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === item.href ? "page" : undefined}
              className="block py-3 text-3xl font-semibold tracking-tight"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
