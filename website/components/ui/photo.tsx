import type { PhotoInfo } from "@/lib/photos"
import { cn } from "@/lib/utils"

const widths = [640, 1024, 1600, 2200]

/** A photo that fills its box. Remote images are served at a size that suits the screen. */
export function Photo({
  photo,
  className,
  sizes = "100vw",
  eager = false,
}: {
  photo: PhotoInfo
  className?: string
  sizes?: string
  eager?: boolean
}) {
  const remote = photo.src.startsWith("https://images.unsplash.com")
  const at = (w: number) => `${photo.src}?w=${w}&q=75&auto=format&fit=crop`
  return (
    <img
      src={remote ? at(1600) : photo.src}
      srcSet={remote ? widths.map((w) => `${at(w)} ${w}w`).join(", ") : undefined}
      sizes={remote ? sizes : undefined}
      alt={photo.alt}
      style={photo.focus ? { objectPosition: photo.focus } : undefined}
      loading={eager ? "eager" : "lazy"}
      className={cn("bg-sky object-cover", className)}
    />
  )
}
