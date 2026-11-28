import { Art, C, type ArtProps } from "./art"

// The Anchor's seven tools. These are the detailed drawings — they star in the box scene.

export function Pinwheel({ className, label = "Pinwheel" }: ArtProps) {
  return (
    <Art label={label} className={className} viewBox="0 0 100 130">
      <path d="M48 52 L53 52 L55 128 L50 129 Z" fill={C.kraft} />
      <path d="M50 50 C 44 30, 30 22, 22 26 C 30 36, 40 44, 50 50 Z" fill={C.terracotta} />
      <path d="M50 50 C 70 44, 78 30, 74 22 C 64 30, 56 40, 50 50 Z" fill={C.ochre} />
      <path d="M50 50 C 56 70, 70 78, 78 74 C 70 64, 60 56, 50 50 Z" fill={C.dusty} />
      <path d="M50 50 C 30 56, 22 70, 26 78 C 36 70, 44 60, 50 50 Z" fill={C.sage} />
      <path className="line" d="M50 50 L 30 30 M50 50 L 70 30 M50 50 L 70 70 M50 50 L 30 70" opacity={0.35} />
      <circle cx="50" cy="50" r="4.2" fill={C.paper} />
      <circle className="no-ink" cx="50" cy="50" r="1.4" fill={C.ink} />
    </Art>
  )
}

export function Bubbles({ className, label = "Bubbles" }: ArtProps) {
  return (
    <Art label={label} className={className} viewBox="0 0 110 120">
      {/* wand */}
      <path d="M22 116 L 26 117 L 44 62 L 40 61 Z" fill={C.dusty} />
      <circle cx="46" cy="50" r="13" fill="none" stroke={C.dusty} strokeWidth={4} className="no-ink" />
      <circle cx="46" cy="50" r="15" fill="none" />
      <circle cx="46" cy="50" r="11" fill="none" />
      {/* bubbles */}
      <circle cx="78" cy="34" r="16" fill={C.paper} fillOpacity={0.55} />
      <path className="line" d="M68 28 A 11 11 0 0 1 78 22" opacity={0.6} />
      <circle cx="92" cy="72" r="9" fill={C.paper} fillOpacity={0.55} />
      <path className="line" d="M87 69 A 6 6 0 0 1 92 66" opacity={0.6} />
      <circle cx="70" cy="8" r="5.5" fill={C.paper} fillOpacity={0.55} />
      <circle className="no-ink" cx="83" cy="38" r="2.4" fill={C.blush} opacity={0.7} />
    </Art>
  )
}

export function Putty({ className, label = "Therapy putty" }: ArtProps) {
  return (
    <Art label={label} className={className} viewBox="0 0 110 90">
      {/* tin */}
      <ellipse cx="50" cy="62" rx="40" ry="16" fill={C.kraftDeep} />
      <path d="M10 50 L 10 62 A 40 16 0 0 0 90 62 L 90 50 Z" fill={C.kraft} />
      <ellipse cx="50" cy="50" rx="40" ry="16" fill={C.paperDeep} />
      {/* putty, squished out of the tin */}
      <path
        d="M24 50 C 18 36, 36 26, 50 30 C 62 20, 86 28, 80 44 C 88 52, 70 60, 54 56 C 42 62, 26 60, 24 50 Z"
        fill={C.sage}
      />
      <path className="line" d="M40 42 C 44 38, 50 38, 54 42 M44 46 C 47 43, 51 43, 54 46" opacity={0.45} />
      {/* lid leaning against it */}
      <ellipse cx="96" cy="52" rx="8" ry="22" fill={C.ochre} transform="rotate(14 96 52)" />
    </Art>
  )
}

export function Mandala({ className, label = "Mandala pages & crayons" }: ArtProps) {
  const petals = Array.from({ length: 8 }, (_, i) => i * 45)
  return (
    <Art label={label} className={className} viewBox="0 0 120 110">
      <g transform="rotate(-6 50 50)">
        <rect x="8" y="6" width="80" height="94" rx="1.5" fill={C.paper} />
        <circle className="line" cx="48" cy="50" r="28" />
        <circle className="line" cx="48" cy="50" r="17" />
        <circle cx="48" cy="50" r="6" fill={C.ochre} />
        {petals.map((a) => (
          <ellipse
            key={a}
            className="no-ink"
            cx="48"
            cy="27"
            rx="5"
            ry="9"
            fill={a % 90 === 0 ? C.blush : "none"}
            stroke={C.ink}
            strokeWidth={0.9}
            transform={`rotate(${a} 48 50)`}
          />
        ))}
      </g>
      {/* crayons */}
      <g transform="rotate(28 96 70)">
        <rect x="90" y="44" width="10" height="46" rx="1.5" fill={C.terracotta} />
        <path d="M90 44 L 95 32 L 100 44 Z" fill={C.terracottaDeep} />
        <rect className="no-ink" x="90" y="60" width="10" height="8" fill={C.paper} opacity={0.5} />
      </g>
      <g transform="rotate(52 104 80)">
        <rect x="98" y="58" width="10" height="44" rx="1.5" fill={C.dusty} />
        <path d="M98 58 L 103 46 L 108 58 Z" fill={C.ink} opacity={0.75} />
      </g>
    </Art>
  )
}

export function Plush({ className, label = "Comfort plush" }: ArtProps) {
  return (
    <Art label={label} className={className} viewBox="0 0 100 110">
      <circle cx="30" cy="22" r="10" fill={C.blush} />
      <circle cx="70" cy="22" r="10" fill={C.blush} />
      <circle className="no-ink" cx="30" cy="22" r="5" fill={C.terracotta} opacity={0.35} />
      <circle className="no-ink" cx="70" cy="22" r="5" fill={C.terracotta} opacity={0.35} />
      <ellipse cx="50" cy="78" rx="28" ry="26" fill={C.blush} />
      <ellipse cx="22" cy="72" rx="9" ry="14" fill={C.blush} transform="rotate(30 22 72)" />
      <ellipse cx="78" cy="72" rx="9" ry="14" fill={C.blush} transform="rotate(-30 78 72)" />
      <circle cx="50" cy="40" r="25" fill={C.blush} />
      <ellipse cx="50" cy="48" rx="10" ry="7" fill={C.paper} />
      <circle className="no-ink" cx="41" cy="36" r="2.2" fill={C.ink} />
      <circle className="no-ink" cx="59" cy="36" r="2.2" fill={C.ink} />
      <path className="line" d="M47 46 L 53 46 L 50 49 Z M50 49 L 50 52 M46 53 Q 50 56 54 53" />
      {/* hand stitched heart patch */}
      <path d="M50 86 C 44 78, 38 84, 50 94 C 62 84, 56 78, 50 86 Z" fill={C.terracotta} />
      <path className="line" d="M42 72 l2 2 M48 70 l2 2 M54 70 l2 2" strokeDasharray="1.5 2" opacity={0.5} />
    </Art>
  )
}

export function WorryDoll({ className, label = "Wooden worry doll" }: ArtProps) {
  const stripes = [C.terracotta, C.ochre, C.dusty, C.sage, C.terracotta, C.ochre]
  return (
    <Art label={label} className={className} viewBox="0 0 60 120">
      <circle cx="30" cy="18" r="12" fill={C.kraft} />
      <path d="M18 12 C 20 2, 40 2, 42 12 C 36 9, 24 9, 18 12 Z" fill={C.ink} />
      <circle className="no-ink" cx="26" cy="19" r="1.3" fill={C.ink} />
      <circle className="no-ink" cx="34" cy="19" r="1.3" fill={C.ink} />
      <path className="line" d="M27 24 Q 30 26 33 24" />
      <path d="M18 34 L 42 34 L 44 104 L 16 104 Z" fill={C.paperDeep} />
      {stripes.map((c, i) => (
        <rect key={i} className="no-ink" x="17" y={36 + i * 11} width="26" height="7" fill={c} />
      ))}
      <path d="M17 104 L 22 116 L 28 116 L 28 104 Z M32 104 L 32 116 L 38 116 L 43 104 Z" fill={C.kraft} />
    </Art>
  )
}

export function Lifebook({ className, label = "Lifebook mini binder" }: ArtProps) {
  return (
    <Art label={label} className={className} viewBox="0 0 100 110">
      {/* pages peeking out */}
      <rect x="22" y="10" width="68" height="90" rx="2" fill={C.paper} transform="rotate(3 56 55)" />
      <rect x="14" y="8" width="72" height="94" rx="3" fill={C.dusty} />
      <rect x="14" y="8" width="12" height="94" fill={C.dusty} />
      <path className="line" d="M26 8 L 26 102" opacity={0.5} />
      {[24, 55, 86].map((y) => (
        <circle key={y} cx="20" cy={y} r="3" fill={C.paperDeep} />
      ))}
      {/* paper label with handwriting */}
      <rect x="36" y="30" width="42" height="24" rx="1" fill={C.paper} transform="rotate(-3 57 42)" />
      <text
        x="57"
        y="46"
        textAnchor="middle"
        transform="rotate(-3 57 42)"
        style={{ font: "500 13px var(--font-caveat), cursive", fill: "var(--ink)" }}
      >
        my story
      </text>
      <path d="M58 70 C 54 64, 48 68, 58 78 C 68 68, 62 64, 58 70 Z" fill={C.ochre} />
    </Art>
  )
}
