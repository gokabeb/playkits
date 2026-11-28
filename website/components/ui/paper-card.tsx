import { cn } from "@/lib/utils"

// A piece of paper lying on the page: grain, soft shadow, optional tilt.
export function PaperCard({
  children,
  className,
  rotate = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode
  className?: string
  rotate?: number
  as?: "div" | "article" | "li" | "figure"
}) {
  return (
    <Tag
      className={cn("grain paper-shadow relative bg-paper", className)}
      style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}
    >
      {children}
    </Tag>
  )
}
