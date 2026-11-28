import { C } from "./art"

// The kraft box, drawn in a 400 × 330 coordinate space.
// Layers (back to front): <BoxBack/> (inside of the box), flaps, the tools, <BoxBody/> (front wall).
// The front wall is its own layer so tools can rise up from behind it.

export const BOX_VIEWBOX = "0 0 400 330"

type Pt = readonly [number, number]

// The four edges of the box's opening.
const FRONT_L: Pt = [60, 150]
const FRONT_R: Pt = [340, 150]
const BACK_L: Pt = [90, 105]
const BACK_R: Pt = [310, 105]
const MID_Y = 127.5

export type FlapSide = "front" | "back" | "left" | "right"

const FLAPS: Record<FlapSide, { hinge: [Pt, Pt]; d: string }> = {
  front: { hinge: [FRONT_L, FRONT_R], d: `M60 150 L340 150 L325 ${MID_Y} L75 ${MID_Y} Z` },
  back: { hinge: [BACK_L, BACK_R], d: `M90 105 L310 105 L325 ${MID_Y} L75 ${MID_Y} Z` },
  left: { hinge: [FRONT_L, BACK_L], d: "M60 150 L90 105 L142 117 L134 141 Z" },
  right: { hinge: [FRONT_R, BACK_R], d: "M340 150 L310 105 L258 117 L266 141 Z" },
}

/**
 * Folds a flap around its hinge line. s = cos(angle): 1 is closed (lying on top),
 * -1 is fully open (flipped out over the hinge). Implemented as a scale of the
 * component perpendicular to the hinge, so the hinge itself never moves.
 */
export function hingeMatrix([p0, p1]: [Pt, Pt], s: number): string {
  const dx = p1[0] - p0[0]
  const dy = p1[1] - p0[1]
  const len = Math.hypot(dx, dy)
  const nx = -dy / len
  const ny = dx / len
  const k = s - 1
  const a = 1 + k * nx * nx
  const b = k * nx * ny
  const c = k * nx * ny
  const d = 1 + k * ny * ny
  const e = p0[0] - (a * p0[0] + c * p0[1])
  const f = p0[1] - (b * p0[0] + d * p0[1])
  return `matrix(${a} ${b} ${c} ${d} ${e} ${f})`
}

const edge = { stroke: C.ink, strokeWidth: 1.5, strokeLinejoin: "round" as const }

export function BoxFlap({ side, angle = 0 }: { side: FlapSide; angle?: number }) {
  const flap = FLAPS[side]
  const s = Math.cos((angle * Math.PI) / 180)
  // Past 90° we see the flap's inside, which is paler and unprinted.
  const showingInside = s < 0
  return (
    <g data-flap={side} transform={hingeMatrix(flap.hinge, s)}>
      <path d={flap.d} fill={showingInside ? "#dcc49c" : C.kraft} {...edge} />
      {!showingInside && (side === "front" || side === "back") && (
        <path
          d={side === "front" ? "M120 140 L280 140" : "M130 114 L270 114"}
          stroke={C.kraftDeep}
          strokeWidth={6}
          opacity={0.35}
        />
      )}
    </g>
  )
}

/** The inside of the open box: back wall and floor in shadow. */
export function BoxBack() {
  return (
    <g data-box-back>
      <path d="M60 150 L340 150 L310 105 L90 105 Z" fill="#8a6c45" {...edge} />
      <path d="M90 105 L310 105 L306 128 L94 128 Z" fill="#6f5535" opacity={0.6} />
    </g>
  )
}

/** The front wall of the box, with its stamp and shipping marks. */
export function BoxBody() {
  return (
    <g data-box-body>
      <path d="M60 150 L340 150 L330 310 L70 310 Z" fill={C.kraft} {...edge} />
      {/* corrugation shading at the top lip */}
      <path d="M62 150 L338 150 L337 160 L63 160 Z" fill={C.kraftDeep} opacity={0.35} />
      {/* rubber stamp */}
      <g transform="rotate(-5 200 230)" opacity={0.88}>
        <rect x="128" y="198" width="144" height="62" rx="4" fill="none" stroke={C.terracotta} strokeWidth={3} />
        <rect x="134" y="204" width="132" height="50" rx="2" fill="none" stroke={C.terracotta} strokeWidth={1} />
        <text
          x="200"
          y="236"
          textAnchor="middle"
          style={{
            font: "600 26px var(--font-fraunces), Georgia, serif",
            fill: "var(--terracotta)",
            letterSpacing: "0.02em",
          }}
        >
          Playkits
        </text>
      </g>
      <text
        x="200"
        y="290"
        textAnchor="middle"
        style={{ font: "500 16px var(--font-caveat), cursive", fill: "var(--ink)", opacity: 0.7 }}
      >
        handle with care
      </text>
      {/* this-way-up arrows */}
      <g stroke={C.ink} strokeWidth={2} fill="none" opacity={0.55} strokeLinecap="round">
        <path d="M92 210 L92 182 M84 190 L92 182 L100 190" />
        <path d="M308 210 L308 182 M300 190 L308 182 L316 190" />
      </g>
    </g>
  )
}
