import { describe, it, expect } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { site } from "@/lib/site"

describe("pill menu", () => {
  it("opens to show every page plus Give", () => {
    render(<Header />)
    const button = screen.getByRole("button", { name: /menu/i })
    expect(button.getAttribute("aria-expanded")).toBe("false")
    fireEvent.click(button)
    expect(button.getAttribute("aria-expanded")).toBe("true")
    const menu = screen.getByRole("navigation", { name: /site/i })
    const hrefs = Array.from(menu.querySelectorAll("a")).map((a) => a.getAttribute("href"))
    expect(hrefs).toEqual(["/kits", "/science", "/field-notes", "/about", "/partners", "/give"])
  })

  it("closes when Escape is pressed", () => {
    render(<Header />)
    const button = screen.getByRole("button", { name: /menu/i })
    fireEvent.click(button)
    fireEvent.keyDown(document, { key: "Escape" })
    expect(button.getAttribute("aria-expanded")).toBe("false")
  })
})

describe("footer", () => {
  it("links to Instagram and email, and states nonprofit status", () => {
    const { container } = render(<Footer />)
    const hrefs = Array.from(container.querySelectorAll("a")).map((a) => a.getAttribute("href"))
    expect(hrefs).toContain(site.instagram)
    expect(hrefs).toContain(`mailto:${site.email}`)
    expect(container.textContent).toContain("501(c)(3)")
    expect(container.textContent).toContain("made by volunteers, by hand.")
  })
})
