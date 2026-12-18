"use client"

import Link from "next/link"
import { useState } from "react"
import { Photo } from "@/components/ui/photo"
import { photos } from "@/lib/photos"
import { cn } from "@/lib/utils"

const tools = [
  {
    photo: photos.bigBubble,
    name: "Bubbles",
    why: "A bubble only holds if you blow slowly. That long breath out tells the body it's safe.",
  },
  {
    photo: photos.putty,
    name: "Putty",
    why: "Squeezing and stretching brings a child back into their body when they feel far away.",
  },
  {
    photo: photos.coloring,
    name: "Coloring pages",
    why: "Once the body is calm, a quiet task helps the thinking brain come back.",
  },
  {
    photo: photos.plush,
    name: "A soft friend",
    why: "Something to hold, and someone to speak through when the words are hard.",
  },
]

/** What $15 buys: pick a tool to see it and read why it's in the box. */
export function Inside() {
  const [active, setActive] = useState(0)
  return (
    <section
      aria-labelledby="inside-title"
      className="wrap grid gap-10 py-20 sm:py-32 lg:grid-cols-12 lg:gap-16"
    >
      <div className="relative aspect-square overflow-hidden rounded-lg lg:order-2 lg:col-span-7 lg:aspect-auto lg:min-h-[40rem]">
        {tools.map((t, i) => (
          <div
            key={t.name}
            aria-hidden={i !== active}
            className={cn(
              "absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none",
              i === active ? "opacity-100" : "opacity-0",
            )}
          >
            <Photo photo={t.photo} sizes="(min-width: 1024px) 58vw, 100vw" className="h-full w-full" />
          </div>
        ))}
      </div>

      <div className="flex flex-col justify-center lg:col-span-5">
        <h2 id="inside-title" className="title">
          What $15 puts in a child&apos;s hands
        </h2>
        <ul className="mt-8">
          {tools.map((t, i) => (
            <li key={t.name} className="border-t border-ink/15">
              <button
                type="button"
                aria-expanded={i === active}
                aria-controls={`tool-${i}`}
                onClick={() => setActive(i)}
                className={cn(
                  "w-full cursor-pointer py-4 text-left text-2xl font-semibold tracking-tight transition-colors",
                  i !== active && "text-ink-soft hover:text-ink",
                )}
              >
                {t.name}
              </button>
              <p
                id={`tool-${i}`}
                hidden={i !== active}
                className="max-w-[40ch] pb-5 text-lg leading-relaxed text-ink-soft"
              >
                {t.why}
              </p>
            </li>
          ))}
        </ul>
        <p className="border-t border-ink/15 pt-5 text-lg leading-relaxed">
          Plus a pinwheel, a wooden worry doll and a lifebook binder.{" "}
          <Link href="/science" className="text-link">
            Read the science
          </Link>
        </p>
      </div>
    </section>
  )
}
