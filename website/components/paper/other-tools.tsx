import { Art, C, type ArtProps } from "./art"

// Simpler drawings for the Circle, Facilitator, and Resilience Pack.

export function BoardGame({ className, label = "Cooperative board games" }: ArtProps) {
  const path = [
    [20, 76], [32, 76], [44, 76], [56, 76], [68, 76], [80, 76],
    [80, 64], [80, 52], [68, 52], [56, 52], [44, 52], [32, 52], [20, 52],
    [20, 40], [20, 28], [32, 28], [44, 28], [56, 28], [68, 28], [80, 28],
  ]
  const fills = [C.terracotta, C.ochre, C.dusty, C.sage]
  return (
    <Art label={label} className={className}>
      <rect x="8" y="14" width="86" height="76" rx="3" fill={C.paperDeep} transform="rotate(-3 50 52)" />
      <g transform="rotate(-3 50 52)">
        {path.map(([x, y], i) => (
          <rect key={i} className="no-ink" x={x - 5} y={y - 5} width="10" height="10" rx="1.5" fill={fills[i % 4]} opacity={0.85} />
        ))}
        <circle cx="44" cy="70" r="5" fill={C.paper} />
        <path d="M36 66 L 40 56 L 44 66 Z" fill={C.ink} />
        <path d="M60 46 L 64 36 L 68 46 Z" fill={C.terracottaDeep} />
      </g>
    </Art>
  )
}

export function Rhythm({ className, label = "Rhythm instruments" }: ArtProps) {
  return (
    <Art label={label} className={className} viewBox="0 0 110 100">
      {/* hand drum */}
      <path d="M12 40 L 12 76 A 30 10 0 0 0 72 76 L 72 40 Z" fill={C.terracotta} />
      <path className="line" d="M18 46 L 30 82 M42 50 L 42 86 M66 46 L 54 82" opacity={0.4} />
      <ellipse cx="42" cy="40" rx="30" ry="10" fill={C.paper} />
      {/* egg shaker */}
      <ellipse cx="90" cy="70" rx="13" ry="17" fill={C.ochre} transform="rotate(20 90 70)" />
      <path className="line" d="M80 64 Q 90 60 100 70" opacity={0.5} />
    </Art>
  )
}

export function Parachute({ className, label = "Play parachute" }: ArtProps) {
  const segs = [C.terracotta, C.ochre, C.dusty, C.sage, C.blush, C.terracotta]
  return (
    <Art label={label} className={className} viewBox="0 0 120 80">
      {segs.map((c, i) => {
        const a0 = Math.PI + (i * Math.PI) / segs.length
        const a1 = Math.PI + ((i + 1) * Math.PI) / segs.length
        const p = (a: number) => `${60 + 54 * Math.cos(a)} ${70 + 54 * Math.sin(a)}`
        return <path key={i} d={`M60 70 L ${p(a0)} A 54 54 0 0 1 ${p(a1)} Z`} fill={c} />
      })}
      <circle cx="60" cy="70" r="6" fill={C.paper} />
    </Art>
  )
}

export function StoryCards({ className, label = "Story cards" }: ArtProps) {
  return (
    <Art label={label} className={className} viewBox="0 0 110 100">
      <rect x="14" y="22" width="44" height="62" rx="3" fill={C.paper} transform="rotate(-14 36 53)" />
      <rect x="34" y="16" width="44" height="62" rx="3" fill={C.paper} transform="rotate(-2 56 47)" />
      <g transform="rotate(-2 56 47)">
        <path d="M40 40 L 50 30 L 60 40 L 60 54 L 40 54 Z" fill={C.dusty} />
      </g>
      <rect x="54" y="18" width="44" height="62" rx="3" fill={C.paper} transform="rotate(12 76 49)" />
      <g transform="rotate(12 76 49)">
        <circle cx="76" cy="38" r="8" fill={C.ochre} />
        <path className="line" d="M64 64 L 76 52 L 88 64 Z" />
      </g>
    </Art>
  )
}

export function EmotionPoster({ className, label = "Emotion poster set" }: ArtProps) {
  const faces = [
    { x: 30, y: 34, mouth: "M24 40 Q 30 45 36 40", c: C.ochre },
    { x: 66, y: 34, mouth: "M60 43 Q 66 38 72 43", c: C.dusty },
    { x: 30, y: 70, mouth: "M24 76 L 36 76", c: C.sage },
    { x: 66, y: 70, mouth: "M61 78 Q 66 72 71 78", c: C.blush },
  ]
  return (
    <Art label={label} className={className}>
      <rect x="10" y="12" width="80" height="80" rx="1" fill={C.paper} transform="rotate(2 50 52)" />
      {faces.map((f) => (
        <g key={f.x + "-" + f.y}>
          <circle className="no-ink" cx={f.x} cy={f.y} r="12" fill={f.c} />
          <circle className="no-ink" cx={f.x - 4} cy={f.y - 3} r="1.4" fill={C.ink} />
          <circle className="no-ink" cx={f.x + 4} cy={f.y - 3} r="1.4" fill={C.ink} />
          <path className="line" d={f.mouth} />
        </g>
      ))}
    </Art>
  )
}

export function GuideBook({ className, label = "Facilitator guide" }: ArtProps) {
  return (
    <Art label={label} className={className} viewBox="0 0 100 110">
      <rect x="22" y="14" width="64" height="86" rx="2" fill={C.paperDeep} />
      <rect x="16" y="10" width="64" height="86" rx="2" fill={C.sage} />
      <rect x="16" y="10" width="8" height="86" fill={C.sage} />
      <path className="line" d="M24 10 L 24 96" opacity={0.5} />
      <path className="line" d="M34 34 L 70 34 M34 42 L 62 42" />
      <rect x="34" y="62" width="30" height="14" rx="1" fill={C.paper} />
    </Art>
  )
}

export function Manual({ className, label = "Training manual" }: ArtProps) {
  return (
    <Art label={label} className={className} viewBox="0 0 110 110">
      <rect x="18" y="12" width="70" height="88" rx="3" fill={C.terracotta} />
      {[22, 40, 58].map((y, i) => (
        <rect key={y} x="86" y={y} width="12" height="14" rx="2" fill={[C.ochre, C.dusty, C.sage][i]} />
      ))}
      <rect x="18" y="12" width="12" height="88" fill={C.terracottaDeep} />
      <rect x="38" y="26" width="40" height="22" rx="1" fill={C.paper} />
      <path className="line" d="M43 33 L 72 33 M43 40 L 64 40" />
    </Art>
  )
}

export function ActivityCards({ className, label = "Activity implementation cards" }: ArtProps) {
  return (
    <Art label={label} className={className} viewBox="0 0 110 90">
      <rect x="14" y="26" width="80" height="50" rx="2" fill={C.paperDeep} transform="rotate(-4 54 51)" />
      <rect x="12" y="20" width="80" height="50" rx="2" fill={C.paper} transform="rotate(3 52 45)" />
      <g transform="rotate(3 52 45)">
        <path className="line" d="M20 32 L 60 32 M20 40 L 82 40 M20 48 L 74 48 M20 56 L 66 56" opacity={0.55} />
        <rect x="64" y="20" width="6" height="50" fill={C.terracotta} />
      </g>
    </Art>
  )
}

export function PhoneCall({ className, label = "Quarterly support calls" }: ArtProps) {
  return (
    <Art label={label} className={className} viewBox="0 0 110 100">
      <path
        d="M18 30 C 16 20, 26 14, 34 18 L 40 30 C 42 34, 38 38, 34 38 C 38 52, 48 62, 62 66 C 62 62, 66 58, 70 60 L 82 66 C 86 74, 80 84, 70 82 C 42 78, 22 58, 18 30 Z"
        fill={C.ochre}
      />
      <path
        className="line"
        d="M78 76 C 86 80, 90 72, 86 66 C 82 60, 92 56, 96 62 C 100 68, 104 60, 100 54"
        opacity={0.7}
      />
    </Art>
  )
}

export function SensoryBag({ className, label = "Compact sensory bag" }: ArtProps) {
  return (
    <Art label={label} className={className} viewBox="0 0 100 110">
      <path d="M26 34 C 10 60, 14 100, 50 100 C 86 100, 90 60, 74 34 Z" fill={C.kraft} />
      <path d="M24 26 L 76 26 L 74 36 L 26 36 Z" fill={C.kraftDeep} />
      <path className="line" d="M30 31 C 40 28, 60 34, 70 31" strokeDasharray="2 2.5" />
      <path className="line" d="M50 31 C 46 18, 34 14, 30 6 M50 31 C 56 18, 68 16, 72 8" />
      <path d="M40 64 C 34 56, 26 64, 40 76 C 54 64, 46 56, 40 64 Z" fill={C.blush} transform="translate(10 0)" />
    </Art>
  )
}

export function EmotionCards({ className, label = "Picture emotion cards" }: ArtProps) {
  return (
    <Art label={label} className={className} viewBox="0 0 110 100">
      <rect x="10" y="20" width="48" height="64" rx="4" fill={C.paper} transform="rotate(-8 34 52)" />
      <g transform="rotate(-8 34 52)">
        <circle cx="34" cy="48" r="14" fill={C.dusty} />
        <path className="line" d="M27 55 Q 34 50 41 55" />
      </g>
      <rect x="50" y="18" width="48" height="64" rx="4" fill={C.paper} transform="rotate(7 74 50)" />
      <g transform="rotate(7 74 50)">
        <circle cx="74" cy="46" r="14" fill={C.ochre} />
        <path className="line" d="M67 50 Q 74 56 81 50" />
      </g>
    </Art>
  )
}

export function BreathStraw({ className, label = "Pocket breath tool" }: ArtProps) {
  return (
    <Art label={label} className={className} viewBox="0 0 100 110">
      {/* blow-pipe with a floating ball */}
      <path d="M44 104 L 50 104 L 52 56 L 46 56 Z" fill={C.dusty} />
      <path d="M34 44 C 34 58, 64 58, 64 44 L 58 52 L 40 52 Z" fill={C.dusty} />
      <circle cx="49" cy="26" r="9" fill={C.terracotta} />
      <path className="line" d="M46 40 L 46 36 M52 40 L 52 36" strokeDasharray="1.5 2" opacity={0.6} />
    </Art>
  )
}

export function SimpleGame({ className, label = "Wordless game" }: ArtProps) {
  return (
    <Art label={label} className={className} viewBox="0 0 100 100">
      {/* wooden spinning top */}
      <path d="M48 10 L 54 10 L 54 30 L 48 30 Z" fill={C.kraftDeep} />
      <path d="M20 40 C 20 30, 82 30, 82 40 L 51 90 Z" fill={C.kraft} />
      <ellipse cx="51" cy="38" rx="31" ry="8" fill={C.ochre} />
      <path className="line" d="M26 48 Q 51 56 76 48" opacity={0.5} />
    </Art>
  )
}
