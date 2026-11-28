import { describe, it, expect } from "vitest"
import { buildMailto } from "@/lib/mailto"

function parse(href: string) {
  const [addr, query] = href.split("?")
  const params = new URLSearchParams(query.replace(/\+/g, "%2B"))
  return { addr, subject: params.get("subject")!, body: params.get("body")! }
}

describe("buildMailto", () => {
  it("keeps special characters and line breaks intact", () => {
    const href = buildMailto({ name: "Ana", org: "Q&A House #2", message: "Hi?\nThanks" })
    expect(href.startsWith("mailto:kgupta1219@gmail.com?subject=")).toBe(true)
    const { addr, subject, body } = parse(href)
    expect(addr).toBe("mailto:kgupta1219@gmail.com")
    expect(subject).toBe("Partner inquiry — Q&A House #2")
    expect(body).toContain("Organization: Q&A House #2")
    expect(body).toContain("Hi?\nThanks")
  })

  it("uses the person's name in the subject when there's no organization", () => {
    const { subject } = parse(buildMailto({ name: "Ana", org: "  ", message: "" }))
    expect(subject).toBe("Partner inquiry — Ana")
  })

  it("never puts raw spaces or newlines in the link", () => {
    const href = buildMailto({ name: "A B", org: "C D", message: "line one\nline two" })
    expect(href).not.toMatch(/[\s]/)
  })
})
