import type { PhotoInfo } from "@/lib/photos"
import { Photo } from "./photo"

/** Opening of an inner page: a title, a short introduction, and an optional wide photo. */
export function PageHeader({
  title,
  children,
  photo,
  photoClassName = "",
}: {
  title: string
  children?: React.ReactNode
  photo?: PhotoInfo
  photoClassName?: string
}) {
  return (
    <header className="pt-32 sm:pt-40">
      <div className="wrap pb-12 sm:pb-16">
        <h1 className="max-w-[16ch] text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[1] tracking-[-0.04em]">
          {title}
        </h1>
        {children && <div className="mt-6 max-w-[54ch] text-xl leading-relaxed text-ink-soft">{children}</div>}
      </div>
      {photo && <Photo photo={photo} eager className={`h-[46vh] min-h-72 w-full sm:h-[68vh] ${photoClassName}`} />}
    </header>
  )
}
