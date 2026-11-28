// The motion of the box scene, as pure functions of scroll progress (0 → 1).
// Because every pose is computed from progress alone, scrolling back up simply
// plays the scene in reverse, and "no animation" is just progress = 1.
//
// Timeline: 0–0.3 flaps open · 0.3–0.7 tools fly out on arcs · 0.85+ pins appear.

export type Pose = { x: number; y: number; rotate: number; scale: number; opacity: number }
export type Slot = { x: number; y: number; rotate: number }
export type Breakpoint = "sm" | "lg"

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
const easeOut = (t: number) => 1 - (1 - t) * (1 - t)

const FLAPS_END = 0.3
const FLIGHT_START = 0.3
const FLIGHT_LENGTH = 0.22
const STAGGER_SPAN = 0.18 // last tool leaves at 0.48 and lands at 0.70
const ARC_HEIGHT = 30 // how far above the straight line a tool rises, in % of stage
const PINS_AT = 0.85

/** Where tools start: just inside the box's mouth, in % of the stage. */
export const BOX_MOUTH = { x: 50, y: 66 } as const

export function flapAngle(progress: number): number {
  return 180 * easeInOut(clamp01(progress / FLAPS_END))
}

export function headlineOpacity(progress: number): number {
  return 1 - clamp01((progress - 0.3) / 0.2)
}

export function pinsVisible(progress: number): boolean {
  return progress >= PINS_AT
}

export function toolPose(
  progress: number,
  index: number,
  count: number,
  slot: Slot,
  origin: { x: number; y: number } = BOX_MOUTH,
): Pose {
  const p = clamp01(progress)
  const start = FLIGHT_START + (count > 1 ? index / (count - 1) : 0) * STAGGER_SPAN
  const u = clamp01((p - start) / FLIGHT_LENGTH)
  // Alternate the spin so tools tumble in different directions.
  const spin = (index % 2 === 0 ? 1 : -1) * (22 + (index % 3) * 6)

  if (u === 0) return { x: origin.x, y: origin.y, rotate: 0, scale: 0.6, opacity: 0 }
  if (u === 1) return { x: slot.x, y: slot.y, rotate: slot.rotate, scale: 1, opacity: 1 }

  return {
    x: lerp(origin.x, slot.x, easeOut(u)),
    // Straight line from mouth to slot, lifted by a parabola so it arcs up and falls.
    y: lerp(origin.y, slot.y, u) - ARC_HEIGHT * 4 * u * (1 - u),
    rotate: slot.rotate + spin * (1 - u) * (1 - u),
    scale: lerp(0.6, 1, easeOut(u)),
    opacity: Math.min(1, u * 5),
  }
}

// Hand-placed landing spots for seven tools around the open box.
// lg: box sits low and centre; tools fan out to the right, leaving the top-left for the kit card. sm: box at the bottom, tools above.
const SLOTS: Record<Breakpoint, Slot[]> = {
  lg: [
    { x: 47, y: 18, rotate: 6 },
    { x: 67, y: 13, rotate: -5 },
    { x: 87, y: 24, rotate: 9 },
    { x: 88, y: 58, rotate: -6 },
    { x: 68, y: 38, rotate: 4 },
    { x: 46, y: 40, rotate: -3 },
    { x: 14, y: 66, rotate: 4 },
  ],
  sm: [
    { x: 20, y: 18, rotate: -6 },
    { x: 50, y: 15, rotate: 4 },
    { x: 80, y: 20, rotate: -4 },
    { x: 20, y: 42, rotate: 5 },
    { x: 50, y: 38, rotate: -3 },
    { x: 80, y: 44, rotate: 6 },
    { x: 50, y: 60, rotate: -5 },
  ],
}

/** Landing spots for `count` tools: an evenly spread subset of the seven. */
export function layoutFor(bp: Breakpoint, count: number): Slot[] {
  const all = SLOTS[bp]
  if (count >= all.length) return all.slice(0, count)
  return Array.from({ length: count }, (_, i) => all[Math.round((i * (all.length - 1)) / Math.max(1, count - 1))])
}
