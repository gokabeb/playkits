# Playkits.org Redesign — "The Box Opens"

Date: 2026-11-27
Status: approved 2026-11-27

## Intent

Rebuild playkits.org from scratch so it feels hand-made by a designer, not
generated from a template. The feeling to get across is **playful and warm**:
a printed children's book crossed with a clinical field guide. Calm enough for
a trauma-recovery mission, but with one memorable, playful moment that makes
the site unmistakably its own.

Two audiences:

- **Donors** need an emotional connection and proof that money becomes kits
  ($15 = one child's kit, 100% to programs, 200+ kits delivered).
- **Clinics, shelters, schools** need clinical credibility (the science behind
  each tool) and an easy way to reach Karan.

## Goals

- A landing experience built around one idea: **a paper-craft box that bursts
  open as you scroll, spilling out the tools inside a kit.**
- The burst lands in an "Anatomy of a Kit": each tool sits where it fell, with
  a pin that explains why it is in the box (the neuroscience).
- After the box, the page becomes the story of the organization: what it is,
  what it has done (200+ kits, 5+ partner organizations), the founder's story,
  the book, how partners work, and how to give.
- Real numbers in the initial HTML. Search engines and no-JS visitors see
  "200+", never "0+".
- Keep the **pill-shaped dropdown menu** as navigation (the round button that
  opens a pill menu). Its look is restyled to the new system; the interaction
  stays.

## Non-goals

- No CMS or database. Content lives in typed data files in the repo.
- No payment processing on-site. Donate buttons go to the existing GoFundMe
  (`gofundme.com/playkits`).
- No 3D/WebGL.

## Anti-goals (failure even if it works)

- Looks like a SaaS landing page: identical 3- or 4-column card rows,
  `01 / 02 / 03` numbered blocks, generic line icons, gradient blobs,
  glassmorphism, bouncy hover effects.
- Looks like a daycare: primary red/blue/yellow, cartoon fonts.
- Animation that feels like a tech demo or is stressful (fast, flashy,
  shaking). Motion must be slow and physical: paper falling, not confetti.
- Anything that makes up facts. No invented partner names, testimonials,
  or donor reports.

## Constraints

- Existing stack: Next.js 16 (App Router), Tailwind v4, framer-motion,
  lucide-react. Build on these; no new heavy dependencies.
- Deployed from `main` (likely Vercel).
- Must respect `prefers-reduced-motion`: the box renders already open with
  tools in place, no scroll animation.
- Must work on phones (most donor traffic arrives from Instagram).
- Accessibility: pins are buttons with readable labels; the scroll scene has
  a text equivalent; colour contrast AA.

## Approaches considered

| | Approach | Trade-off |
|---|---|---|
| **A (picked)** | Illustrated paper-craft scene: SVG box and tools, scroll-driven with framer-motion | Fast, fits the children's-book feel, no photos needed, landing and Anatomy become one piece. Needs careful illustration work. |
| B | 3D WebGL box with physics | Most striking, but needs a 3D model per tool, slow on phones, reads as a tech demo. |
| C | Photo cutouts of real tools | Most authentic, but requires a photo shoot; no kit photos exist today. |

Karan picked **A**. Real photos of individual tools can replace illustrations
later without changing the structure.

## Visual system

**Paper and ink.** Everything looks cut from paper and printed in ink.

- Canvas: unbleached paper `#F5F0E8`, with a very faint paper grain texture
  (inline SVG noise, low opacity). Never pure white.
- Ink: `#1F1E1B` for text.
- Sage `#8A9A7B` (calm / regulation, the science voice).
- Kite-red / terracotta `#C4553A` (warmth, primary buttons).
- Ochre `#D9A441` (highlights, underlines, the "200+").
- Kraft `#C9A878` (the box itself, cardboard).
- Each tool illustration uses these plus one or two muted accents
  (dusty blue `#7C98B3`, blush `#E3B5A4`), flat fills with a slightly offset
  ink outline (the "misregistered print" look) and a soft paper drop shadow.

**Type.**

- Headlines and pull-quotes: **Fraunces** (soft, wonky optical axis — set
  `SOFT` and `WONK` for a hand-made feel).
- Body and UI: **DM Sans**.
- Metadata only (`$15 / KIT`, `501(c)(3)`, `VAGAL BRAKE`, field-note dates):
  **IBM Plex Mono**, small caps tracking.
- One handwritten accent for margin notes: **Caveat**, used sparingly
  (max 3–4 places on the home page), like pencil notes in a field guide.

**Layout.** Asymmetric editorial grids (5/7, 4/8 splits), generous margins,
text columns ~60ch. Elements occasionally overlap section edges like paper
scraps (a tape strip, a torn edge). No identical card rows anywhere.

**Motion.** Slow eases (`[0.22, 1, 0.36, 1]`, 0.8–1.2s), small distances.
Paper pieces rotate a few degrees as they settle. No scale-bounce on hover;
hovers lift a piece of paper 2px and deepen its shadow.

## Site map

The old pages are removed and replaced:

| Route | Purpose |
|---|---|
| `/` | The box scene → organization story (see below) |
| `/kits` | All four kits in depth; each with its own illustrated anatomy |
| `/science` | The field guide: Polyvagal Theory, Neurosequential Model, window of tolerance, written as an illustrated monograph |
| `/about` | Founder story (KQED piece, Catan origin), the book, how it is run (volunteer, 501(c)(3)) |
| `/partners` | What a partner receives + the inquiry form |
| `/give` | Unit-based giving tiers → GoFundMe |
| `/field-notes` | Journal: short dated entries |
| `/field-notes/[slug]` | One entry |

`/playkits`, `/donate`, `/contact`, `/stories` redirect to their new homes
(`/kits`, `/give`, `/partners#inquire`, `/field-notes`) via `next.config`
redirects, so existing links keep working.

Menu (pill dropdown): Kits · Science · Field Notes · About · Partners, plus a
terracotta "Give" pill.

## Home page, top to bottom

### 1. The box (scroll scene)

A tall section (~300vh) with a sticky stage.

- **Start (scroll 0):** the closed kraft box sits centre, slightly rotated,
  on the paper canvas. The Playkits logo is "stamped" on its side. Above it,
  the headline in Fraunces: *"Healing, through play."* Below, a Caveat
  margin note with a small hand-drawn arrow: *"scroll to open"*. Mono line:
  `200+ KITS DELIVERED · 100% TO PROGRAMS`.
- **0 → 30%:** the lid flaps wobble, then fold open (each flap is its own SVG
  path rotating on its hinge, with perspective faked by skew/scale).
- **30 → 70%:** the tools of **The Anchor** burst upward and outward, each on
  its own arc with a little rotation, staggered: pinwheel, bubble wand,
  therapy putty, mandala page + crayons, comfort plush, worry doll, lifebook
  binder. The headline fades out as they rise.
- **70 → 100%:** the tools settle into a loose, hand-arranged flat-lay around
  the open box (each with a soft shadow, as if dropped on a table). Numbered
  pins fade in next to each tool.

Pins: clicking (or tapping) a pin opens a small paper tag with the tool name,
the mono science label, and one plain-language sentence, e.g.:

- Pinwheel — `BREATH · VAGAL BRAKE` — "A long, slow breath out spins it.
  That same breath tells the nervous system it is safe."
- Therapy putty — `PROPRIOCEPTION` — "Squeezing gives the body deep pressure
  input, which grounds a child who feels far away."

Science copy is adapted from the existing `/science` and `/playkits` content;
no new clinical claims.

A small row of four paper tabs under the scene switches the flat-lay
between kits (Anchor / Circle / Facilitator / Resilience Pack). Each tab
shows price, who it serves, and a "Fund this kit" link. Switching kits
cross-fades the tools; the box animation only plays once.

Reduced motion / no JS: the scene renders in its final, opened state with
pins visible, and a plain list of the tools and reasons below it (also the
screen-reader version).

### 2. What we've done (impact)

An ink-dark band (`#1F1E1B` on paper) laid out like a printed ledger, not
cards: large Fraunces numerals with mono labels, separated by hairlines.

- **200+** kits delivered
- **5+** partner organizations
- **100%** of donations to programs
- **$0** overhead · volunteer-run · 501(c)(3)

Numbers are rendered server-side as final values; a client-side roll-up only
plays when the band enters view (and not at all with reduced motion).

### 3. The story

Asymmetric magazine spread (5/7). Left: the Catan photo
(`karan-playing-catan.png`) as a taped-in snapshot, slightly rotated.
Right: a large Fraunces pull-quote from the origin story — *"Catan wasn't
only about winning or losing — it was about learning, bonding and finding
sanctuary together."* — with attribution and a link to the KQED Perspectives
piece (`kqed.org/perspectives/201601145776/karan-gupta-more-than-a-board-game`).

### 4. The book

"Come Play With Me" by Karan Gupta. The cover sits on a soft drop shadow,
slightly rotated, next to a two-sentence description tying it to the mission,
and a link: `https://www.amazon.com/dp/B0HGC1TYR8`. Cover image: see open
questions.

### 5. For clinics and shelters

Operational, short. What a partner receives, written as a field-guide
"packing list" (not cards): kits, frontline staff training (The Facilitator),
implementation cards, quarterly support calls. Next to it, the **3-field
inquiry form**: name, organization, message. Submitting opens the visitor's
email app with a pre-filled message to Karan (see open questions). A plain
email link sits under the form as fallback.

### 6. Give (unit-based)

Three paper "price tags" hanging on strings at slightly different heights:

- **$15** — one Anchor Kit, one child
- **$75** — five kits for a shelter intake room
- **$300** — kits + staff training for a partner clinic

Each goes to GoFundMe. Below: "100% goes to kits. No salaries. 501(c)(3),
tax-deductible."

### 7. Footer

Paper-edge top border. Logo, menu links, Instagram (`instagram.com/playkitsorg`),
email, 501(c)(3) line, and one Caveat note: *"made by volunteers, by hand."*

## Field Notes

Entries are MDX-free typed objects in `lib/field-notes.ts` (title, date,
slug, summary, body as paragraphs). Seeded only with entries grounded in
known facts:

- The KQED Perspectives piece (origin of Playkits).
- "Come Play With Me" is published.
- 200 kits delivered milestone.
- Why breath toys work (existing science copy).
- Why cooperative games matter (existing science copy).

The old `/stories` entries that name specific partners or donor reports
("Riverside Shelter", "2023 donors") are **not** carried over, since they
can't be verified as real.

## Content source of truth

- `lib/impact.ts` — kits delivered, partner orgs (already exists).
- `lib/kits.ts` — the four kits: name, type, price, who it serves, contents,
  and per-tool science notes + illustration id.
- `lib/field-notes.ts` — journal entries.
- `lib/site.ts` — links (GoFundMe, Amazon, KQED, Instagram, contact email).

## Illustrations

Hand-authored inline SVG React components in `components/paper/`, one per
tool, plus the box (body, four flaps, lid). Built in the paper/ink style
above: flat fills, slightly offset ink outline, a grain overlay. Each tool
component takes no props beyond `className`. These are the most important
craft in the site; they should look cut and drawn, not like icon-set glyphs.

## Left to the builder

- Exact scroll timings, arc paths, and final flat-lay positions (per
  breakpoint).
- Exact drawing of each illustration within the style rules.
- Copy edits for the plain-language science notes, staying within existing
  claims.
- Sub-page layouts for `/kits`, `/science`, `/about` within the visual
  system and anti-goals.

## Calls made after review (Claude's calls — check these)

- **Illustration scope.** The Anchor is drawn in full (7 tools, box burst,
  pins with science notes). The other three kits get simpler illustrated
  flat-lays that reuse shared pieces where tools overlap (breath tools,
  sensory bag, cards, comfort object) plus a few new drawings. That is
  roughly 7 detailed + ~12 simpler drawings, not 28 detailed ones.
- **Science notes where no source copy exists.** Pins only carry a science
  note when the existing site already supports it (breath tools, bubbles,
  putty/sensory, cooperative games, rhythm, comfort objects, the
  window-of-tolerance framing). Other pins show the tool name and the kit's
  existing goal line (e.g. "Co-regulation & social connection"). No new
  clinical claims.
- **Field-note dates.** `date` is optional. Entries show month and year only
  when known (the KQED piece is January 2016, from its URL). Entries
  without a known date show no date rather than a guessed one.
- **Replaces the forest-green redesign.** This rebuild removes the
  components and palette from the October 2026 redesign; nothing from it is
  kept except `lib/impact.ts`, the logo, and the Catan photo.

## Decided with Karan

- **Partner form** opens a pre-filled email to `kgupta1219@gmail.com`
  (stored in `lib/site.ts`; Karan accepted that it is publicly visible).
- **Book cover:** Amazon blocks automated access, so Karan will add the
  cover file as `website/public/come-play-with-me-cover.jpg`. Until it
  exists, the book section shows an illustrated paper-craft stand-in
  (title + author, no invented artwork) in the same slot, and swaps to the
  real image automatically when the file is present. Book description is
  kept to one neutral line until Karan supplies the blurb.
