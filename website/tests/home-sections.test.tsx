import { describe, it, expect, vi, afterEach } from "vitest"
import { renderToString } from "react-dom/server"
import { render, screen, fireEvent } from "@testing-library/react"
import { Hero } from "@/components/home/hero"
import { Inside } from "@/components/home/inside"
import { Impact } from "@/components/home/impact"
import { BookCover } from "@/components/home/book-cover"
import { GiveOptions } from "@/components/home/give-options"
import { site } from "@/lib/site"

describe("Impact", () => {
  it("prints the real numbers in the server HTML, never zero", () => {
    const text = renderToString(<Impact />).replace(/<[^>]+>/g, "")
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

describe("GiveOptions", () => {
  it("offers $15, $75 and $300, each going to GoFundMe", () => {
    const html = renderToString(<GiveOptions />)
    for (const n of ["$15", "$75", "$300"]) expect(html).toContain(n)
    expect(html.split(`href="${site.gofundme}"`).length - 1).toBe(3)
  })
})

describe("Hero message", () => {
  it("says what we do and where the money goes", () => {
    const text = renderToString(<Hero />).replace(/<[^>]+>/g, "")
    expect(text).toContain("Play kits for children healing from trauma.")
    expect(text).toContain("every dollar goes to kits")
  })
})

describe("Inside the kit", () => {
  it("shows the reason for whichever tool is picked", () => {
    render(<Inside />)
    const putty = screen.getByRole("button", { name: "Putty" })
    expect(putty.getAttribute("aria-expanded")).toBe("false")
    fireEvent.click(putty)
    expect(putty.getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByText(/Squeezing and stretching/).hidden).toBe(false)
    expect(screen.getByText(/A bubble only holds/).hidden).toBe(true)
  })
})

describe("Hero film", () => {
  afterEach(() => vi.restoreAllMocks())
  const setup = (reduce: boolean) => {
    const play = vi.spyOn(window.HTMLMediaElement.prototype, "play").mockResolvedValue()
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: reduce } as MediaQueryList)
    render(<Hero />)
    return play
  }
  it("plays on its own by default", () => {
    expect(setup(false)).toHaveBeenCalled()
  })
  it("stays still for people who prefer reduced motion", () => {
    expect(setup(true)).not.toHaveBeenCalled()
  })
})
