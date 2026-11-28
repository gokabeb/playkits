import { describe, it, expect, vi } from "vitest"
import { renderToString } from "react-dom/server"
import { render, screen, fireEvent } from "@testing-library/react"
import { BoxScene } from "@/components/scene/box-scene"
import { PinTag } from "@/components/scene/pin-tag"
import { KitTabs } from "@/components/scene/kit-tabs"
import { anchor } from "@/lib/kits"

describe("BoxScene server HTML", () => {
  const html = renderToString(<BoxScene />)

  it("contains the headline and the real kit count", () => {
    const text = html.replace(/<[^>]+>/g, "")
    expect(text).toContain("Healing, through play.")
    expect(html).toContain("200+")
  })

  it("contains every science note as text, for search engines and screen readers", () => {
    for (const t of anchor.tools) if (t.note) expect(html).toContain(t.note.replace(/'/g, "&#x27;"))
  })
})

describe("PinTag", () => {
  it("toggles its tag open and closed", () => {
    const onToggle = vi.fn()
    const tool = anchor.tools[0]
    const { rerender } = render(<PinTag number={1} tool={tool} open={false} onToggle={onToggle} side="right" />)
    const pin = screen.getByRole("button", { name: /pinwheel/i })
    expect(pin.getAttribute("aria-expanded")).toBe("false")
    fireEvent.click(pin)
    expect(onToggle).toHaveBeenCalled()
    rerender(<PinTag number={1} tool={tool} open onToggle={onToggle} side="right" />)
    expect(pin.getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByText(tool.note!)).toBeTruthy()
  })
})

describe("KitTabs", () => {
  it("switches to another kit and shows its price", () => {
    const onChange = vi.fn()
    const { rerender } = render(<KitTabs value="anchor" onChange={onChange} />)
    fireEvent.click(screen.getByRole("tab", { name: /the circle/i }))
    expect(onChange).toHaveBeenCalledWith("circle")
    rerender(<KitTabs value="circle" onChange={onChange} />)
    expect(screen.getByText("$70 per kit")).toBeTruthy()
  })
})
