import { describe, it, expect } from "vitest"
import { flapAngle, toolPose, layoutFor, headlineOpacity, pinsVisible, type Slot } from "@/lib/burst"

const slot: Slot = { x: 20, y: 30, rotate: -8 }

describe("flapAngle", () => {
  it("starts closed and is fully open by 30% of the scroll", () => {
    expect(flapAngle(0)).toBe(0)
    expect(flapAngle(0.3)).toBe(180)
    expect(flapAngle(1)).toBe(180)
  })
})

describe("toolPose", () => {
  it("hides every tool inside the box at the start", () => {
    for (let i = 0; i < 7; i++) expect(toolPose(0, i, 7, slot).opacity).toBe(0)
  })

  it("puts every tool exactly on its slot at the end", () => {
    for (let i = 0; i < 7; i++)
      expect(toolPose(1, i, 7, slot)).toEqual({ x: 20, y: 30, rotate: -8, scale: 1, opacity: 1 })
  })

  it("clamps progress outside 0–1", () => {
    expect(toolPose(-0.5, 3, 7, slot)).toEqual(toolPose(0, 3, 7, slot))
    expect(toolPose(1.7, 3, 7, slot)).toEqual(toolPose(1, 3, 7, slot))
  })

  it("moves smoothly, with no jumps between nearby scroll positions", () => {
    for (let i = 0; i < 7; i++) {
      let prev = toolPose(0, i, 7, slot)
      for (let p = 0.01; p <= 1.0001; p += 0.01) {
        const next = toolPose(p, i, 7, slot)
        expect(Math.abs(next.x - prev.x)).toBeLessThan(15)
        expect(Math.abs(next.y - prev.y)).toBeLessThan(15)
        prev = next
      }
    }
  })
})

describe("layoutFor", () => {
  const dist = (a: Slot, b: Slot) => Math.hypot(a.x - b.x, a.y - b.y)
  for (const [bp, gap] of [["sm", 14], ["lg", 10]] as const) {
    it(`keeps ${bp} slots inside the stage and apart from each other`, () => {
      for (const count of [4, 5, 6, 7]) {
        const slots = layoutFor(bp, count)
        expect(slots).toHaveLength(count)
        for (const s of slots) {
          expect(s.x).toBeGreaterThanOrEqual(8)
          expect(s.x).toBeLessThanOrEqual(92)
          expect(s.y).toBeGreaterThanOrEqual(12)
          expect(s.y).toBeLessThanOrEqual(88)
        }
        for (let i = 0; i < slots.length; i++)
          for (let j = i + 1; j < slots.length; j++) expect(dist(slots[i], slots[j])).toBeGreaterThanOrEqual(gap)
      }
    })
  }
})

describe("headline and pins", () => {
  it("fades the headline out as the tools rise", () => {
    expect(headlineOpacity(0)).toBe(1)
    expect(headlineOpacity(0.5)).toBe(0)
  })
  it("shows pins only once the tools have landed", () => {
    expect(pinsVisible(0.84)).toBe(false)
    expect(pinsVisible(0.85)).toBe(true)
  })
})
