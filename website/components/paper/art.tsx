import { cn } from "@/lib/utils"

export type ArtProps = { className?: string; label?: string }

// Shorthand for the palette inside SVG fills.
export const C = {
  paper: "var(--paper)",
  paperDeep: "var(--paper-deep)",
  ink: "var(--ink)",
  sage: "var(--sage)",
  terracotta: "var(--terracotta)",
  terracottaDeep: "var(--terracotta-deep)",
  ochre: "var(--ochre)",
  kraft: "var(--kraft)",
  kraftDeep: "var(--kraft-deep)",
  dusty: "var(--dusty)",
  blush: "var(--blush)",
} as const

/**
 * Renders a drawing twice: once as flat colour, once as an ink outline
 * nudged a little off-register, like a two-pass print.
 * Inside children: class "line" = ink-only detail (drawn once),
 * class "no-ink" = colour with no outline.
 */
export function Art({
  label,
  viewBox = "0 0 100 100",
  className,
  children,
}: {
  label: string
  viewBox?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={viewBox}
      className={cn("paper-art overflow-visible", className)}
    >
      <g className="fills">{children}</g>
      <g className="ink-pass" aria-hidden transform="translate(1.1 0.9)">
        {children}
      </g>
    </svg>
  )
}
