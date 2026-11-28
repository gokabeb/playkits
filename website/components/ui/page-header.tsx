import { MarginNote } from "./margin-note"

// Opening of an inner page: a large title, a short standfirst, and an optional pencil note.
export function PageHeader({
  title,
  children,
  note,
}: {
  title: string
  children?: React.ReactNode
  note?: string
}) {
  return (
    <header className="mx-auto max-w-[88rem] px-4 pb-16 pt-36 sm:px-8 sm:pt-44">
      <div className="grid gap-8 lg:grid-cols-12">
        <h1 className="font-display text-[clamp(3rem,8vw,7.5rem)] leading-[0.9] lg:col-span-8">{title}</h1>
        {note && (
          <MarginNote className="self-end text-2xl lg:col-span-3 lg:col-start-10" rotate={-4}>
            {note}
          </MarginNote>
        )}
      </div>
      {children && <div className="mt-8 max-w-[52ch] text-xl leading-relaxed text-ink-soft">{children}</div>}
    </header>
  )
}
