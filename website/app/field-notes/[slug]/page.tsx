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
  return note ? { title: `${note.title} | Playkits.org`, description: note.summary } : {}
}

export default async function NotePage({ params }: Props) {
  const note = noteBySlug((await params).slug)
  if (!note) notFound()
  const date = formatNoteDate(note.date)
  return (
    <main className="mx-auto max-w-[44rem] px-4 pb-28 pt-36 sm:px-8 sm:pt-44">
      <Link href="/field-notes" className="text-link">
        All field notes
      </Link>
      <h1 className="mt-6 text-[clamp(2.6rem,6vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.035em]">{note.title}</h1>
      {date && (
        <time dateTime={note.date} className="mt-4 block text-ink-soft">
          {date}
        </time>
      )}
      <div className="mt-10 space-y-6 text-xl leading-[1.6]">
        {note.body.map((para) => (
          <p key={para}>{para}</p>
        ))}
      </div>
    </main>
  )
}
