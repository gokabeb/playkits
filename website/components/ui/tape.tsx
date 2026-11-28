import { cn } from "@/lib/utils"

// A strip of translucent masking tape holding something to the page.
export function Tape({ className, rotate = -4 }: { className?: string; rotate?: number }) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute block h-7 w-24 bg-[color-mix(in_oklab,var(--ochre)_28%,var(--paper))]/80 opacity-90",
        "[clip-path:polygon(2%_0,98%_4%,100%_96%,0_100%)]",
        className,
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
    />
  )
}
