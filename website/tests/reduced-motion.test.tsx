import { describe, it, expect } from "vitest"
import { act } from "react"
import { renderToString } from "react-dom/server"
import { hydrateRoot } from "react-dom/client"
import { anchor } from "@/lib/kits"
import { BoxScene } from "@/components/scene/box-scene"

// This visitor has asked their system for reduced motion. Set before anything reads it.
const reduceMatchMedia = (query: string) =>
  ({
    matches: query.includes("prefers-reduced-motion: reduce"),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }) as unknown as MediaQueryList
window.matchMedia = reduceMatchMedia

describe("BoxScene with reduced motion", () => {
  it("hydrates the server HTML without a mismatch, then shows the box open", async () => {
    // A real server has no window, so its HTML can't know the preference: it must be the closed box.
    const html = renderToString(<BoxScene />)
    expect(html).toContain("h-[320vh]")

    const container = document.createElement("div")
    container.innerHTML = html
    document.body.appendChild(container)
    const errors: unknown[] = []
    await act(async () => {
      hydrateRoot(container, <BoxScene />, { onRecoverableError: (e) => errors.push(e) })
    })
    expect(errors).toEqual([])

    const section = container.querySelector("section")!
    expect(section.className).not.toContain("h-[320vh]")
    for (const tool of anchor.tools) {
      const art = [...container.querySelectorAll('[role="img"]')].find((el) => el.getAttribute("aria-label") === tool.name)
      expect(art, tool.name).toBeDefined()
      expect((art!.parentElement as HTMLElement).style.opacity).toBe("1")
    }
  })
})
