import { describe, it, expect } from "vitest"
import { renderToString } from "react-dom/server"
import { render } from "@testing-library/react"
import { ImpactLedger } from "@/components/home/impact-ledger"
import { BookCover } from "@/components/home/book-cover"
import { GiveTags } from "@/components/home/give-tags"
import { site } from "@/lib/site"

describe("ImpactLedger", () => {
  it("prints the real numbers in the server HTML, never zero", () => {
    const text = renderToString(<ImpactLedger />).replace(/<[^>]+>/g, "")
    for (const n of ["200+", "5+", "100%", "$0"]) expect(text).toContain(n)
    expect(text).not.toMatch(/(^|[^0-9])0\+/)
    expect(text).not.toMatch(/(^|[^0-9])0%/)
  })
})

describe("BookCover", () => {
  it("shows a paper stand-in, not a broken image, when the cover file is missing", () => {
    const { container } = render(<BookCover />)
    expect(container.querySelector("img")).toBeNull()
    expect(container.textContent).toContain("Come Play With Me")
    expect(container.textContent).toContain("Karan Gupta")
  })
})

describe("GiveTags", () => {
  it("offers $15, $75 and $300, each going to GoFundMe", () => {
    const html = renderToString(<GiveTags />)
    for (const n of ["$15", "$75", "$300"]) expect(html).toContain(n)
    expect(html.split(`href="${site.gofundme}"`).length - 1).toBe(3)
  })
})
