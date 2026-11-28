import { useSyncExternalStore } from "react"

const QUERY = "(prefers-reduced-motion: reduce)"

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY)
  mq.addEventListener("change", onChange)
  return () => mq.removeEventListener("change", onChange)
}

/**
 * Whether the visitor asked for reduced motion.
 * The server can't know, so it (and the hydrating client) say "no"; React then
 * re-renders with the real answer. Unlike reading matchMedia during the first
 * client render, this never makes the hydrated tree disagree with the server HTML.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  )
}
