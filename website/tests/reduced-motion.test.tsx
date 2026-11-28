import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { anchor } from "@/lib/kits"

// Visitors who ask for reduced motion get the box already open, with no scroll-driven scene.
vi.mock("framer-motion", async (importOriginal) => ({
  ...(await importOriginal<typeof import("framer-motion")>()),
  useReducedMotion: () => true,
}))

const { BoxScene } = await import("@/components/scene/box-scene")

describe("BoxScene with reduced motion", () => {
  it("shows every tool landed and drops the tall scroll track", () => {
    const { container } = render(<BoxScene />)
    const section = container.querySelector("section")!
    expect(section.className).not.toContain("h-[320vh]")
    for (const tool of anchor.tools) {
      const art = screen.getAllByRole("img", { name: tool.name })[0]
      expect(art.parentElement!.style.opacity).toBe("1")
    }
  })
})
