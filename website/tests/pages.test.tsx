import { describe, it, expect } from "vitest"
import { renderToString } from "react-dom/server"
import FieldNotesPage from "@/app/field-notes/page"
import NotePage, { generateStaticParams } from "@/app/field-notes/[slug]/page"
import KitsPage from "@/app/kits/page"
import { fieldNotes } from "@/lib/field-notes"
import { kits } from "@/lib/kits"

// Strip tags and decode the one entity React emits for apostrophes.
const text = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/&#x27;/g, "'")

describe("Field Notes", () => {
  it("pre-builds a page for every note", async () => {
    const params = await generateStaticParams()
    expect(params.map((p) => p.slug).sort()).toEqual(fieldNotes.map((n) => n.slug).sort())
  })

  it("lists every note, with a date only where one is known", () => {
    const html = renderToString(<FieldNotesPage />)
    for (const n of fieldNotes) expect(text(html)).toContain(n.title)
    expect(text(html)).toContain("April 2025")
    expect(html.match(/<time/g)?.length ?? 0).toBe(fieldNotes.filter((n) => n.date).length)
  })

  it("renders one note's full text", async () => {
    const note = fieldNotes[0]
    const html = renderToString(await NotePage({ params: Promise.resolve({ slug: note.slug }) }))
    for (const para of note.body) expect(text(html)).toContain(para)
  })
})

describe("Kits page", () => {
  it("shows all four kits with their prices", () => {
    const t = text(renderToString(<KitsPage />))
    for (const k of kits) {
      expect(t).toContain(k.name)
      expect(t).toContain(`$${k.price}`)
    }
  })
})

describe("Science page", () => {
  it("explains bottom-up regulation and the window of tolerance", async () => {
    const { default: SciencePage } = await import("@/app/science/page")
    const t = text(renderToString(<SciencePage />))
    for (const s of ["Survival brain", "Feeling brain", "Thinking brain", "window of tolerance", "Hyperarousal", "Hypoarousal", "vagal brake"])
      expect(t).toContain(s)
  })
})

describe("About page", () => {
  it("tells the founding story and links the founder", async () => {
    const { default: AboutPage } = await import("@/app/about/page")
    const html = renderToString(<AboutPage />)
    expect(text(html)).toContain("Catan")
    expect(text(html)).toContain("501(c)(3)")
    expect(html).toContain("https://www.linkedin.com/in/karanguptasf/")
  })
})

describe("Partners page", () => {
  it("lists who we partner with, the steps in order, and the inquiry form", async () => {
    const { default: PartnersPage } = await import("@/app/partners/page")
    const html = renderToString(<PartnersPage />)
    const t = text(html)
    for (const s of ["Schools", "Foster care", "Shelters", "Humanitarian"]) expect(t).toContain(s)
    const at = ["Discovery call", "Choosing kits", "Staff training", "Ongoing support"].map((s) => t.indexOf(s))
    expect(at.every((i) => i >= 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
    expect(html).toContain('id="inquire"')
  })
})

describe("Give page", () => {
  it("shows the tiers and what each kit costs", async () => {
    const { default: GivePage } = await import("@/app/give/page")
    const t = text(renderToString(<GivePage />))
    for (const k of kits) expect(t).toContain(`$${k.price}`)
    expect(t).toContain("100%")
  })
})
