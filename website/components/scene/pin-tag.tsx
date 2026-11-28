"use client"

import { AnimatePresence, motion } from "framer-motion"
import type { Tool } from "@/lib/kits"
import { cn } from "@/lib/utils"

// A numbered pin on a tool. Opening it hangs a paper specimen tag beside the tool.
export function PinTag({
  number,
  tool,
  open,
  onToggle,
  side,
  fallback,
  showTag = true,
}: {
  number: number
  tool: Tool
  open: boolean
  onToggle: () => void
  side: "left" | "right"
  /** Shown when the tool has no science note (the kit's goal). */
  fallback?: string
  /** Phones show the tag as a card at the bottom of the scene instead. */
  showTag?: boolean
}) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-label={`${tool.name}: why it's in the box`}
        className={cn(
          "paper-shadow flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-ink font-display text-lg transition-colors duration-500",
          open ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-ochre",
        )}
      >
        {number}
      </button>

      <AnimatePresence>
        {open && showTag && (
          <motion.div
            role="note"
            initial={{ opacity: 0, y: -6, rotate: side === "right" ? -4 : 4 }}
            animate={{ opacity: 1, y: 0, rotate: side === "right" ? -1.5 : 1.5 }}
            exit={{ opacity: 0, y: -4, transition: { duration: 0.2 } }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "absolute top-1/2 z-10 w-64 -translate-y-1/2",
              side === "right" ? "left-[calc(100%+1.25rem)]" : "right-[calc(100%+1.25rem)]",
            )}
          >
            {/* the string from pin to tag */}
            <span
              aria-hidden
              className={cn(
                "absolute top-1/2 h-px w-5 bg-ink",
                side === "right" ? "-left-5" : "-right-5",
              )}
            />
            <TagCard tool={tool} fallback={fallback} side={side} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** The paper specimen tag itself: name, rubber-stamp label, and why it's in the box. */
export function TagCard({
  tool,
  fallback,
  side = "right",
}: {
  tool: Tool
  fallback?: string
  side?: "left" | "right"
}) {
  const [kind, detail] = (tool.tag ?? "").toLowerCase().split(" · ")
  return (
    <div className="grain paper-shadow relative rounded-sm border-[1.5px] border-ink bg-paper p-4 text-left">
      <span
        aria-hidden
        className={cn(
          "absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-[1.5px] border-ink bg-paper-deep",
          side === "right" ? "left-2" : "right-2",
        )}
      />
      <p className="pl-4 font-display text-xl leading-tight">{tool.name}</p>
      {tool.tag && (
        <p className="mt-2 inline-block -rotate-1 border border-terracotta px-1.5 py-0.5 font-mono text-[11px] leading-snug text-terracotta">
          {kind}
          {detail && <span className="block">{detail}</span>}
        </p>
      )}
      <p className="mt-2 text-[15px] leading-snug text-ink-soft">{tool.note ?? fallback}</p>
    </div>
  )
}
