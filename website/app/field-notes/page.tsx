import type { Metadata } from "next"
import Link from "next/link"
import { fieldNotes, formatNoteDate } from "@/lib/field-notes"
import { PageHeader } from "@/components/ui/page-header"

export const metadata: Metadata = {
  title: "Field Notes | Playkits.org",
  description: "Short notes from Playkits: where it started, what we've learned, and the science behind the kits.",
}

export default function FieldNotesPage() {
  return (
    <main className="pb-10">
      <PageHeader title="Field Notes" note="kept as we go">
        Short notes on where Playkits came from, what we&apos;re learning, and the science behind the tools.
      </PageHeader>
      <ul className="mx-auto max-w-[60rem] px-4 sm:px-8">
        {fieldNotes.map((note) => {
          const date = formatNoteDate(note.date)
          return (
            <li key={note.slug} className="border-t border-ink/15 last:border-b">
              <Link
                href={`/field-notes/${note.slug}`}
                className="group grid gap-2 py-8 sm:grid-cols-[9rem_1fr] sm:gap-8"
              >
                <span className="pt-2 font-mono text-sm text-ink-soft">
                  {date && <time dateTime={note.date}>{date}</time>}
                </span>
                <span>
                  <span className="block font-display text-3xl leading-tight transition-colors group-hover:text-terracotta sm:text-4xl">
                    {note.title}
                  </span>
                  <span className="mt-2 block max-w-[56ch] text-lg text-ink-soft">{note.summary}</span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
