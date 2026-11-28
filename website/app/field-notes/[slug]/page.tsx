import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { fieldNotes, formatNoteDate, noteBySlug } from "@/lib/field-notes"

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return fieldNotes.map((n) => ({ slug: n.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = noteBySlug((await params).slug)
  return note ? { title: `${note.title} · Field Notes`, description: note.summary } : {}
}

export default async function NotePage({ params }: Props) {
  const note = noteBySlug((await params).slug)
  if (!note) notFound()
  const date = formatNoteDate(note.date)
  return (
    <main className="mx-auto max-w-[44rem] px-4 pb-16 pt-36 sm:px-8 sm:pt-44">
      <Link href="/field-notes" className="ink-link text-ink-soft">
        All field notes
      </Link>
      <h1 className="mt-6 font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.95]">{note.title}</h1>
      {date && (
        <time dateTime={note.date} className="mt-4 block font-mono text-sm text-ink-soft">
          {date}
        </time>
      )}
      <div className="mt-10 space-y-6 font-display text-xl leading-[1.6]">
        {note.body.map((para) => (
          <p key={para}>{para}</p>
        ))}
      </div>
    </main>
  )
}
