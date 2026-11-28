import { cn } from "@/lib/utils"

// A handwritten pencil note in the margin, like a field-guide annotation.
export function MarginNote({
  children,
  className,
  rotate = -2,
}: {
  children: React.ReactNode
  className?: string
  rotate?: number
}) {
  return (
    <p
      className={cn("font-hand text-xl leading-tight text-ink-soft", className)}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </p>
  )
}
