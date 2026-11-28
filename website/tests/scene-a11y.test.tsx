import { describe, it, expect } from "vitest"
import { renderToString } from "react-dom/server"
import { render, screen } from "@testing-library/react"
import { BoxScene } from "@/components/scene/box-scene"
import { anchor } from "@/lib/kits"

describe("BoxScene before the tools land", () => {
  it("keeps the hidden pins and kit tabs out of the tab order", () => {
    render(<BoxScene />)
    const pins = anchor.tools.map((t) => screen.getByRole("button", { name: new RegExp(t.name, "i"), hidden: true }))
    const tabs = screen.getAllByRole("tab", { hidden: true })
    for (const el of [...pins, ...tabs]) expect(el.closest("[inert]")).not.toBeNull()
  })
})

describe("BoxScene without JavaScript", () => {
  it("drops the tall scroll track and the sticky stage, and hides the screen-reader duplicate", () => {
    const html = renderToString(<BoxScene />)
    const noscript = html.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1] ?? ""
    expect(noscript).toContain("[data-scene-track]")
    expect(noscript).toContain("[data-scene-stage]")
    expect(noscript).toContain("[data-scene-sr]")
    expect(html).toMatch(/data-scene-track/)
  })
})
