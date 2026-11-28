"use client"

import { useEffect, useRef, useState } from "react"
import { useInView, useReducedMotion } from "framer-motion"

/**
 * Shows the final number from the first render (so search engines and
 * no-JS visitors read the real value). Once it scrolls into view, it rolls
 * up from zero — unless the visitor prefers reduced motion.
 */
export function CountUp({
  end,
  prefix = "",
  suffix = "",
  duration = 1600,
  className,
}: {
  end: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(end)

  useEffect(() => {
    if (!inView || reduce) return
    let raf = 0
    let start: number | null = null
    const tick = (t: number) => {
      start ??= t
      const k = Math.min(1, (t - start) / duration)
      setValue(Math.round(end * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce, end, duration])

  return (
    <span ref={ref} className={className}>
      {`${prefix}${value}${suffix}`}
    </span>
  )
}
