// Field Notes: short journal entries. Only facts we can stand behind.
// `date` is "YYYY-MM" and optional — leave it out rather than guess.

export type FieldNote = {
  slug: string
  title: string
  date?: string
  summary: string
  body: string[]
}

export const fieldNotes: FieldNote[] = [
  {
    slug: "more-than-a-board-game",
    title: "More than a board game",
    date: "2025-04",
    summary: "Where Playkits started: a KQED Perspectives piece about Catan, a father, and finding a way through grief in play.",
    body: [
      "When Karan couldn't play sports, his father found another way to connect with him: board games. Catan became their thing.",
      "After his father died, those games became a way to work through what words couldn't express. In a KQED Perspectives piece, Karan wrote that Catan was never only about winning or losing. It was about learning, bonding, and finding sanctuary together.",
      "Playkits grew from that: the idea that play can be a safe place, and that the right tools can help a child find it.",
    ],
  },
  {
    slug: "two-hundred-kits",
    title: "Two hundred kits",
    summary: "More than 200 playkits are now in the hands of children, through partner organizations.",
    body: [
      "We have now delivered more than 200 playkits, working through partner organizations who know the children and families they serve.",
      "Every kit was paid for by donations, and every dollar went to the kits themselves. Thank you to everyone who made a box possible.",
    ],
  },
  {
    slug: "come-play-with-me",
    title: "Come Play With Me",
    summary: "Karan's book is out — a book about play, and why it matters.",
    body: [
      "Come Play With Me, by Karan Gupta, is now available.",
      "It carries the same belief as the kits: that play is one of the ways children heal.",
    ],
  },
  {
    slug: "why-breath-toys-work",
    title: "Why breath toys work",
    summary: "Bubbles and pinwheels look simple. They are a direct line to the vagus nerve.",
    body: [
      "Why do simple things like bubbles and pinwheels calm an anxious child so well? The answer lies in the vagus nerve.",
      "Both toys ask for a long, slow breath out. That breath engages the body's 'vagal brake', slowing the heart and signalling safety — before a child is asked to think or talk.",
      "Trauma unsettles the lower, survival parts of the brain first, so we start there: bottom-up, with the body.",
    ],
  },
  {
    slug: "why-cooperative-games-matter",
    title: "Why cooperative games matter",
    summary: "When everyone wins or loses together, play builds empathy instead of rivalry.",
    body: [
      "Competitive games can put a child on guard. Cooperative games work differently: the group wins or loses together.",
      "That shared goal draws on the pathways tied to empathy and social connection — which is why the Circle kit is built around them.",
    ],
  },
]

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

export function formatNoteDate(d?: string): string | null {
  if (!d) return null
  const [y, m] = d.split("-")
  const month = MONTHS[Number(m) - 1]
  return month ? `${month} ${y}` : y
}

export function noteBySlug(slug: string): FieldNote | undefined {
  return fieldNotes.find((n) => n.slug === slug)
}
