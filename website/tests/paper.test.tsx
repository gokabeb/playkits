import { describe, it, expect } from "vitest"
import { render } from "@testing-library/react"
import { toolArt, BoxBody, BoxFlap } from "@/components/paper"
import { kits } from "@/lib/kits"

describe("paper illustrations", () => {
  it("has a drawing for every tool in every kit, labelled with the tool's name", () => {
    for (const kit of kits)
      for (const tool of kit.tools) {
        const Art = toolArt[tool.id]
        expect(Art, tool.id).toBeTypeOf("function")
        const { container, unmount } = render(<Art label={tool.name} />)
        const svg = container.querySelector("svg")
        expect(svg, tool.id).not.toBeNull()
        expect(svg!.getAttribute("aria-label")).toBe(tool.name)
        expect(svg!.getAttribute("role")).toBe("img")
        unmount()
      }
  })

  it("falls back to a default label when none is given", () => {
    const { container } = render(<toolArt.pinwheel />)
    expect(container.querySelector("svg")!.getAttribute("aria-label")).toBe("Pinwheel")
  })

  it("draws the box body and all four flaps", () => {
    const { container } = render(
      <svg>
        <BoxBody />
        {(["back", "left", "right", "front"] as const).map((s) => (
          <BoxFlap key={s} side={s} />
        ))}
      </svg>,
    )
    expect(container.querySelectorAll("[data-flap]")).toHaveLength(4)
    expect(container.querySelector("[data-box-body]")).not.toBeNull()
  })
})
