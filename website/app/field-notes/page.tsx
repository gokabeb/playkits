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
    <main className="pb-24">
      <PageHeader title="Field Notes">
        Short notes on where Playkits came from, what we&apos;re learning, and the science behind the tools.
      </PageHeader>
      <ul className="wrap">
        {fieldNotes.map((note) => {
          const date = formatNoteDate(note.date)
          return (
            <li key={note.slug} className="border-t border-ink/15 last:border-b">
              <Link
                href={`/field-notes/${note.slug}`}
                className="group grid gap-2 py-8 sm:grid-cols-[9rem_1fr] sm:gap-8"
              >
                <span className="pt-2 text-ink-soft">
                  {date && <time dateTime={note.date}>{date}</time>}
                </span>
                <span>
                  <span className="block text-3xl font-semibold leading-tight tracking-tight decoration-sun decoration-2 underline-offset-[6px] group-hover:underline">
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
