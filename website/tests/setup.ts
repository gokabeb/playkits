// Browser features jsdom lacks, needed by framer-motion and Next.js hooks.
import { vi, afterEach } from "vitest"
import { cleanup } from "@testing-library/react"

afterEach(() => cleanup())

if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList
}

class IO {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}
// @ts-expect-error — minimal stub
window.IntersectionObserver ??= IO

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}))
