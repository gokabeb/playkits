import { describe, it, expect } from "vitest"
import { site } from "@/lib/site"
// @ts-expect-error — plain JS config
import nextConfig from "../next.config.mjs"

describe("site links", () => {
  it("points to the right external destinations", () => {
    expect(site.amazon).toBe("https://www.amazon.com/dp/B0HGC1TYR8")
    expect(site.email).toBe("kgupta1219@gmail.com")
    expect(site.gofundme).toBe("https://gofundme.com/playkits")
  })
})

describe("redirects from old pages", () => {
  it("sends old routes to their new homes permanently", async () => {
    const list = await nextConfig.redirects()
    const map = Object.fromEntries(list.map((r: any) => [r.source, r]))
    expect(map["/playkits"].destination).toBe("/kits")
    expect(map["/donate"].destination).toBe("/give")
    expect(map["/contact"].destination).toBe("/partners#inquire")
    expect(map["/stories"].destination).toBe("/field-notes")
    for (const r of list) expect(r.permanent).toBe(true)
  })
})
