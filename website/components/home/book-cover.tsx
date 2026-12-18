import fs from "node:fs"
import path from "node:path"

const COVER = "come-play-with-me-cover.jpg"

/**
 * The real cover if it's been added to /public, otherwise a plain paper stand-in
 * with just the title and author (no invented artwork).
 */
export function BookCover({ className }: { className?: string }) {
  const hasCover = fs.existsSync(path.join(process.cwd(), "public", COVER))
  if (hasCover) {
    return <img src={`/${COVER}`} alt="Come Play With Me, by Karan Gupta" className={className} />
  }
  return (
    <div
      role="img"
      aria-label="Come Play With Me, by Karan Gupta"
      className={`relative flex aspect-[2/3] flex-col justify-between overflow-hidden rounded-r-md bg-ink p-7 text-white ${className ?? ""}`}
    >
      <span aria-hidden className="absolute inset-y-0 left-0 w-3 bg-white/10" />
      <p className="text-4xl font-semibold leading-none tracking-tight">Come Play With Me</p>
      <p className="text-lg">Karan Gupta</p>
    </div>
  )
}
