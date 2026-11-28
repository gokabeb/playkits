import { describe, it, expect } from "vitest"
import { fieldNotes, formatNoteDate } from "@/lib/field-notes"

describe("formatNoteDate", () => {
  it("turns YYYY-MM into a month and year", () => {
    expect(formatNoteDate("2016-01")).toBe("January 2016")
  })
  it("returns null when there is no date", () => {
    expect(formatNoteDate(undefined)).toBeNull()
  })
})

describe("field notes", () => {
  it("has unique slugs", () => {
    expect(new Set(fieldNotes.map((n) => n.slug)).size).toBe(fieldNotes.length)
  })
  it("lists dated entries newest first, then undated ones", () => {
    const firstUndated = fieldNotes.findIndex((n) => !n.date)
    const dated = fieldNotes.filter((n) => n.date).map((n) => n.date!)
    expect(dated).toEqual([...dated].sort().reverse())
    if (firstUndated !== -1) expect(fieldNotes.slice(firstUndated).every((n) => !n.date)).toBe(true)
  })
  it("carries no unverified partner stories", () => {
    expect(JSON.stringify(fieldNotes)).not.toMatch(/Riverside|2023 donors/)
  })
})
