// The four playkits and what's inside them.
// Science notes only appear where the site's existing research copy backs them
// (the four regulatory layers: calm, ground, connect, think).

export type ToolId =
  | "pinwheel"
  | "bubbles"
  | "putty"
  | "mandala"
  | "plush"
  | "worry-doll"
  | "lifebook"
  | "board-game"
  | "rhythm"
  | "parachute"
  | "story-cards"
  | "emotion-poster"
  | "guide-book"
  | "manual"
  | "activity-cards"
  | "phone-call"
  | "sensory-bag"
  | "emotion-cards"
  | "breath-straw"
  | "simple-game"

export type Tool = {
  id: ToolId
  name: string
  /** Short mono label, e.g. "CALM · VAGAL BRAKE". */
  tag?: string
  /** One plain-language sentence on why it's in the box. */
  note?: string
}

export type KitSlug = "anchor" | "circle" | "facilitator" | "resilience"

export type Kit = {
  slug: KitSlug
  name: string
  type: string
  price: number
  priceNote?: string
  serves: string
  goal: string
  summary: string
  tools: Tool[]
}

const breathNote =
  "A long, slow breath out spins it. That same breath tells the nervous system it is safe."

export const anchor: Kit = {
  slug: "anchor",
  name: "The Anchor",
  type: "Individual playkit",
  price: 15,
  serves: "Ages 4–12, any setting",
  goal: "Self-regulation & grounding",
  summary: "A child's own set of tools for calming down, coming back to their body, and making sense of big feelings.",
  tools: [
    { id: "pinwheel", name: "Pinwheel", tag: "CALM · VAGAL BRAKE", note: breathNote },
    {
      id: "bubbles",
      name: "Bubbles",
      tag: "CALM · VAGAL BRAKE",
      note: "Blowing a bubble that doesn't pop takes a slow, steady breath — the kind that gently applies the body's brakes.",
    },
    {
      id: "putty",
      name: "Therapy putty",
      tag: "GROUND · PROPRIOCEPTION",
      note: "Squeezing gives the body deep pressure input, which grounds a child who feels far away.",
    },
    {
      id: "mandala",
      name: "Mandala pages & crayons",
      tag: "THINK · EXECUTIVE FUNCTION",
      note: "Once the body is calm, a quiet, patterned task invites the thinking brain back online.",
    },
    {
      id: "plush",
      name: "Comfort plush",
      tag: "CONNECT · SAFE DISTANCE",
      note: "A soft friend to hold, or to speak through, gives feelings somewhere safe to go.",
    },
    { id: "worry-doll", name: "Wooden worry doll" },
    { id: "lifebook", name: "Lifebook mini binder" },
  ],
}

export const circle: Kit = {
  slug: "circle",
  name: "The Circle",
  type: "Community playkit",
  price: 70,
  serves: "Groups of 15–20 children",
  goal: "Co-regulation & social connection",
  summary: "Games and shared activities that help a group of children settle together and feel connected.",
  tools: [
    {
      id: "board-game",
      name: "Cooperative board games",
      tag: "CONNECT · CO-REGULATION",
      note: "Everyone wins or loses together, so play builds trust and empathy instead of rivalry.",
    },
    { id: "rhythm", name: "Rhythm instruments" },
    { id: "parachute", name: "Play parachute" },
    { id: "story-cards", name: "Story cards" },
    { id: "emotion-poster", name: "Emotion poster set" },
    { id: "guide-book", name: "Facilitator guide" },
  ],
}

export const facilitator: Kit = {
  slug: "facilitator",
  name: "The Facilitator",
  type: "Training kit",
  price: 65,
  priceNote: "one-time · optional",
  serves: "Staff & volunteers",
  goal: "Implementation & knowledge",
  summary: "Everything the adults need to use playkits well: training, activity cards, and a year of support.",
  tools: [
    { id: "manual", name: "Training manual" },
    { id: "activity-cards", name: "Activity implementation cards" },
    { id: "guide-book", name: "Trauma-informed practices guide" },
    { id: "phone-call", name: "Quarterly support calls" },
  ],
}

export const resilience: Kit = {
  slug: "resilience",
  name: "The Resilience Pack",
  type: "Refugee playkit",
  price: 12,
  serves: "Displaced children, ages 3–14",
  goal: "Portable comfort & regulation",
  summary: "A compact, wordless kit that travels with a child and works in any language.",
  tools: [
    {
      id: "sensory-bag",
      name: "Compact sensory bag",
      tag: "GROUND · PROPRIOCEPTION",
      note: "Something to squeeze and hold brings a child back into their body, wherever they are.",
    },
    { id: "emotion-cards", name: "Picture emotion cards" },
    {
      id: "breath-straw",
      name: "Pocket breath tool",
      tag: "CALM · VAGAL BRAKE",
      note: "Slow breathing out works the same in every language — and calms the body first.",
    },
    {
      id: "plush",
      name: "Small comfort object",
      tag: "CONNECT · SAFE DISTANCE",
      note: "Something soft to keep close is a steady thing when everything else is changing.",
    },
    { id: "simple-game", name: "Wordless game" },
  ],
}

export const kits: Kit[] = [anchor, circle, facilitator, resilience]

export function kitBySlug(slug: string): Kit | undefined {
  return kits.find((k) => k.slug === slug)
}
