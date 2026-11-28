"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { nav, give } from "@/lib/nav"
import { cn } from "@/lib/utils"

// Each pill is a slip of coloured paper, a little crooked, like tags on a corkboard.
const pillStyle = [
  { bg: "bg-paper", rotate: -3 },
  { bg: "bg-[#e4e9dc]", rotate: 2 },
  { bg: "bg-[#f3e2bd]", rotate: -1.5 },
  { bg: "bg-[#dfe6ee]", rotate: 2.5 },
  { bg: "bg-[#f1d9cf]", rotate: -2 },
]

const ease = [0.22, 1, 0.36, 1] as const

export function PillMenu() {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const pathname = usePathname()
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)

  // Close on route change.
  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        button.current?.focus()
      }
    }
    const onPointer = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onPointer)
    root.current?.querySelector<HTMLAnchorElement>("nav a")?.focus()
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onPointer)
    }
  }, [open])

  const items = [...nav, give]

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((o) => !o)}
        className="paper-shadow lift relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-ink bg-paper"
      >
        <span aria-hidden className="relative block h-3.5 w-5">
          <span
            className={cn(
              "absolute left-0 top-0 h-[1.5px] w-5 bg-ink transition-transform duration-500 ease-paper",
              open && "translate-y-[6px] rotate-45",
            )}
          />
          <span
            className={cn(
              "absolute bottom-0 left-0 h-[1.5px] w-5 bg-ink transition-transform duration-500 ease-paper",
              open && "-translate-y-[6px] -rotate-45",
            )}
          />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="site-menu"
            aria-label="Site"
            className="absolute right-0 top-[4.5rem] flex w-max flex-col items-end gap-2.5"
            initial="closed"
            animate="open"
            exit="closed"
          >
            {items.map((item, i) => {
              const isGive = item.href === give.href
              const style = pillStyle[i % pillStyle.length]
              const rotate = isGive ? 1.5 : style.rotate
              const active = pathname === item.href
              return (
                <motion.div
                  key={item.href}
                  variants={{
                    closed: { opacity: 0, y: reduce ? 0 : -14, rotate: 0 },
                    open: {
                      opacity: 1,
                      y: 0,
                      rotate,
                      transition: { duration: 0.7, ease, delay: reduce ? 0 : i * 0.045 },
                    },
                  }}
                  exit={{ opacity: 0, y: reduce ? 0 : -8, transition: { duration: 0.25 } }}
                >
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "paper-shadow lift block rounded-full border-[1.5px] border-ink px-6 py-2.5 font-display text-2xl leading-none",
                      isGive ? "bg-terracotta text-paper" : style.bg,
                      active && "underline decoration-ochre decoration-[3px] underline-offset-4",
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              )
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  )
}
