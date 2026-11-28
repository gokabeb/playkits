import { describe, it, expect } from "vitest"
import { kits, anchor } from "@/lib/kits"

describe("kits", () => {
  it("lists the four kits in order with their prices", () => {
    expect(kits.map((k) => k.slug)).toEqual(["anchor", "circle", "facilitator", "resilience"])
    expect(kits.map((k) => k.price)).toEqual([15, 70, 65, 12])
  })

  it("gives the Anchor seven tools, all explained except the worry doll and lifebook", () => {
    expect(anchor.tools).toHaveLength(7)
    for (const t of anchor.tools) {
      const unexplained = t.id === "worry-doll" || t.id === "lifebook"
      expect(Boolean(t.note), t.id).toBe(!unexplained)
      expect(Boolean(t.tag), t.id).toBe(!unexplained)
    }
  })

  it("never has a science note without a label, and keeps notes short", () => {
    for (const k of kits)
      for (const t of k.tools) {
        if (t.note) expect(t.tag, t.id).toBeTruthy()
        if (t.note) expect(t.note.length, t.id).toBeLessThanOrEqual(160)
      }
  })

  it("does not repeat a tool inside one kit", () => {
    for (const k of kits) expect(new Set(k.tools.map((t) => t.id)).size).toBe(k.tools.length)
  })
})
