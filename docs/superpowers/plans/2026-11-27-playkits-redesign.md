# Playkits.org "The Box Opens" Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current site with a paper-craft, editorial redesign whose home page opens with a scroll-driven box that bursts into an interactive "Anatomy of a Kit".

**Architecture:** Next.js App Router pages built from small server components; only interactive pieces (box scene, pins, kit tabs, menu, form, count-up) are client components. All content lives in typed files under `lib/`. The box scene is driven by one pure function, `toolPose(progress, tool)`, so motion is testable and the no-JS/reduced-motion state is just `progress = 1`.

**Tech Stack:** Next.js 16, React 19, Tailwind v4 (`@theme inline`), framer-motion (`useScroll`, `useTransform`), next/font/google, Vitest + Testing Library + jsdom (new dev deps).

**Spec:** `docs/superpowers/specs/2026-11-27-playkits-redesign-design.md`

## Global Constraints

- Colors: paper `#F5F0E8`, ink `#1F1E1B`, sage `#8A9A7B`, terracotta `#C4553A`, ochre `#D9A441`, kraft `#C9A878`, dusty blue `#7C98B3`, blush `#E3B5A4`. Never pure white backgrounds.
- Fonts: Fraunces (headlines, `SOFT`/`WONK` axes), DM Sans (body/UI), IBM Plex Mono (metadata only), Caveat (≤4 margin notes on home).
- Easing `[0.22, 1, 0.36, 1]`, durations 0.8–1.2s; hover = lift 2px + deeper shadow; no scale-bounce.
- Banned: `01 / 02 / 03` numbering, identical 3/4-column card rows, generic line icons as decoration, gradient blobs, glassmorphism.
- No invented facts: no partner names, testimonials, donor reports, or new clinical claims. Science notes only where the spec lists support.
- Numbers render final values in server HTML ("200+", "5+", "100%", "$0").
- `prefers-reduced-motion`: box renders open, tools placed, no scroll animation, no count-up.
- Links: GoFundMe `https://gofundme.com/playkits`; Amazon `https://www.amazon.com/dp/B0HGC1TYR8`; KQED `https://www.kqed.org/perspectives/201601145776/karan-gupta-more-than-a-board-game`; Instagram `https://instagram.com/playkitsorg`; contact `kgupta1219@gmail.com`.
- No new runtime dependencies. Dev deps allowed: `vitest`, `@vitejs/plugin-react`, `jsdom`, `@testing-library/react`.
- Works at 375px wide with no horizontal scroll; AA contrast.

## Review Focus

1. **Crawler / no-JS view** — `curl localhost:3000` must show "200+ kits delivered", the open box's tool list, and every science note as text. Pinned in Task 5 (SSR test) and Task 6 (impact SSR test).
2. **Phone width (375px)** — flat-lay tools and pins must fit inside the stage with pins ≥ 44px tap targets. Pinned in Task 5 (`layoutFor("sm")` bounds test).
3. **Form input with `&`, `#`, `?`, newlines, or empty org** — mailto must stay well-formed and the email app must get the full message. Pinned in Task 6 (`buildMailto` tests).
4. **Cover file missing** — book section must show the paper stand-in, never a broken image. Pinned in Task 6 (`BookCover` test).
5. **Scrolling back up / jumping mid-scene** — poses must be a pure function of progress so the scene reverses cleanly and never sticks. Pinned in Task 5 (`toolPose` monotonic/clamp tests).

---

## File Structure

```
website/
  app/
    layout.tsx              (rewrite) fonts, grain, Header, Footer
    globals.css             (rewrite) tokens + base
    page.tsx                (rewrite) home
    kits/page.tsx           (new)
    science/page.tsx        (rewrite)
    about/page.tsx          (rewrite)
    partners/page.tsx       (rewrite)
    give/page.tsx           (new)
    field-notes/page.tsx    (new)
    field-notes/[slug]/page.tsx (new)
    playkits/ donate/ contact/ stories/  (delete — redirected)
  components/
    layout/header.tsx, pill-menu.tsx, footer.tsx      (rewrite; bubble-menu.tsx deleted)
    paper/                  one file per illustration + index.ts registry
    scene/box-scene.tsx, pin-tag.tsx, kit-tabs.tsx, scene-fallback.tsx
    home/impact-ledger.tsx, story-spread.tsx, book.tsx, book-cover.tsx,
         partner-inquiry.tsx, give-tags.tsx
    ui/count-up.tsx         (rewrite: SSR final value)
    ui/paper-card.tsx, tape.tsx, margin-note.tsx
  lib/
    impact.ts (keep), site.ts, kits.ts, field-notes.ts, burst.ts, mailto.ts
  tests/  *.test.ts(x)
  vitest.config.ts
```

All other files in `components/home`, `components/science`, `components/ui` from the October redesign are deleted except `ui/` shadcn primitives still imported by kept code (delete unused ones only if nothing imports them; `npx next build` is the check).

---

### Task 1: Foundation — strip, tokens, fonts, tests, redirects

**Files:**
- Create: `website/vitest.config.ts`, `website/lib/site.ts`, `website/tests/site.test.ts`, `website/components/ui/margin-note.tsx`, `website/components/ui/tape.tsx`, `website/components/ui/paper-card.tsx`
- Rewrite: `website/app/globals.css`, `website/app/layout.tsx`, `website/next.config.mjs`
- Delete: `website/app/{playkits,donate,contact,stories}/`, `website/components/home/*`, `website/components/science/*`, `website/components/ui/{custom-cursor,floating-particles,tilt-card,pill}.tsx`
- Modify: `website/package.json` (scripts `"test": "vitest run"`)

**Interfaces:**
- Produces: `site` object `{ gofundme, amazon, kqed, instagram, email, orgName }` from `lib/site.ts`; `redirects` exported from `next.config.mjs` as an async function returning `{source, destination, permanent: true}[]`; Tailwind tokens `bg-paper text-ink text-sage bg-terracotta text-ochre bg-kraft text-dusty bg-blush`; font utilities `font-display font-sans font-mono font-hand`; `<MarginNote>` (Caveat, rotated −2°, children), `<Tape className>` (translucent strip), `<PaperCard rotate?: number>` (paper bg, grain, soft shadow).

- [ ] **Step 1:** Install dev deps: `npm --prefix website i -D vitest @vitejs/plugin-react jsdom @testing-library/react`. Add `vitest.config.ts` (jsdom env, `@` alias to `website/`, `tests/**/*.test.ts?(x)`).
- [ ] **Step 2: Write failing test** `tests/site.test.ts`:
  - `site.amazon === "https://www.amazon.com/dp/B0HGC1TYR8"`, `site.email === "kgupta1219@gmail.com"`, `site.gofundme === "https://gofundme.com/playkits"`.
  - `await redirects()` contains `/playkits→/kits`, `/donate→/give`, `/contact→/partners#inquire`, `/stories→/field-notes`, each `permanent: true`.
- [ ] **Step 3:** Run `npm --prefix website test` → FAIL (module not found).
- [ ] **Step 4:** Implement `lib/site.ts` and `redirects` in `next.config.mjs` (keep `typescript.ignoreBuildErrors` and `images.unoptimized`).
- [ ] **Step 5:** Run tests → PASS.
- [ ] **Step 6:** Delete the listed old files. Rewrite `globals.css` with the token set above in `@theme inline`, body `bg-paper text-ink`, a `.grain` utility (inline SVG feTurbulence data-URI at ~6% opacity, `pointer-events:none`), and `::selection` in ochre. Rewrite `layout.tsx` to load Fraunces (`axes: ["SOFT","WONK","opsz"]`), DM Sans, IBM Plex Mono (400/500), Caveat; drop CustomCursor; keep Analytics; render `<Header/>{children}<Footer/>` (Header/Footer stubs returning `null` until Task 4). Temporary `app/page.tsx` returns `<main />`.
- [ ] **Step 7:** Run `npx --prefix website next build --webpack` → succeeds. (Old pages that imported deleted components are either deleted or rewritten as stubs returning `<main />` until their task.)
- [ ] **Step 8:** Commit `chore: strip old design, add paper tokens, fonts, tests, redirects`.

### Task 2: Content data — kits and field notes

**Files:**
- Create: `website/lib/kits.ts`, `website/lib/field-notes.ts`, `website/tests/kits.test.ts`, `website/tests/field-notes.test.ts`

**Interfaces:**
- Produces:
  ```ts
  type ToolId = "pinwheel"|"bubbles"|"putty"|"mandala"|"plush"|"worry-doll"|"lifebook"
    |"board-game"|"rhythm"|"parachute"|"story-cards"|"emotion-poster"|"guide-book"
    |"manual"|"activity-cards"|"phone-call"|"sensory-bag"|"emotion-cards"|"breath-straw"|"simple-game"
  type Tool = { id: ToolId; name: string; tag?: string; note?: string }   // tag = mono label, note = one sentence
  type Kit = { slug: "anchor"|"circle"|"facilitator"|"resilience"; name: string; type: string;
    price: number; priceNote?: string; serves: string; goal: string; summary: string; tools: Tool[] }
  export const kits: Kit[]          // order: anchor, circle, facilitator, resilience
  export const anchor: Kit
  type FieldNote = { slug: string; title: string; date?: string /* "YYYY-MM" */; summary: string; body: string[] }
  export const fieldNotes: FieldNote[]   // newest first; undated last
  export function formatNoteDate(d?: string): string | null   // "2016-01" → "January 2016"
  ```
- Kit facts (from current site): Anchor $15, "Ages 4–12, all settings", "Self-regulation & grounding"; Circle $70, "Groups of 15–20 children", "Co-regulation & social connection"; Facilitator $65 `priceNote: "one-time · optional"`, "Staff & volunteers", "Implementation & knowledge"; Resilience Pack $12, "Displaced children, ages 3–14", "Portable comfort & regulation". Tool lists map the existing `contents` arrays to the ToolIds above.
- Notes allowed (exact tags): pinwheel `BREATH · VAGAL BRAKE`, bubbles `BREATH · VAGAL BRAKE`, putty `PROPRIOCEPTION`, mandala `FOCUS · BILATERAL`, plush `COMFORT OBJECT`, board-game `CO-REGULATION`, rhythm `RHYTHM · BRAINSTEM`, breath-straw `BREATH · VAGAL BRAKE`, sensory-bag `PROPRIOCEPTION`. All other tools: no `tag`, no `note`. Copy for pinwheel and putty is fixed by the spec; write the rest in the same one-sentence plain style using only existing `/science` and `/stories` claims.
- Field notes seed (spec): KQED piece (`date: "2016-01"`), book published (no date), 200 kits milestone (no date), "Why breath toys work", "Why cooperative games matter".

- [ ] **Step 1: Write failing tests:**
  - `kits.map(k=>k.slug)` equals `["anchor","circle","facilitator","resilience"]`; prices `[15,70,65,12]`.
  - `anchor.tools.length === 7`; every Anchor tool has `tag` and `note` except `worry-doll` and `lifebook`.
  - every tool with `note` has a `tag`; no `note` exceeds 160 chars.
  - `formatNoteDate("2016-01") === "January 2016"`; `formatNoteDate(undefined) === null`.
  - field notes: slugs unique; undated entries come after dated ones; none mentions "Riverside".
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement both files. **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: add kit and field-note content`.

### Task 3: Paper illustrations

**Files:**
- Create: `website/components/paper/box.tsx` (exports `BoxBody`, `BoxFlap` with `side: "front"|"back"|"left"|"right"`), one file per ToolId (20 files), `website/components/paper/index.ts`, `website/tests/paper.test.tsx`

**Interfaces:**
- Consumes: `ToolId` from Task 2.
- Produces: `export const toolArt: Record<ToolId, (p: { className?: string }) => JSX.Element>`; `BoxBody`, `BoxFlap`. Each SVG has `viewBox`, `role="img"`, `aria-label` = tool name, uses only token colors via CSS vars, an offset ink outline (second stroke path translated 1.5px), and the shared `<PaperShadow/>` filter id from `box.tsx`.
- Detail level: Anchor's 7 tools + box are detailed (folds, highlights, texture). The other 13 are simpler (2–4 shapes) but same style.

- [ ] **Step 1: Write failing test:** for every ToolId used in `kits`, `toolArt[id]` exists and renders an `svg` with `aria-label` equal to that tool's `name` (pass name via the registry's default label map).
- [ ] **Step 2:** Run → FAIL. **Step 3:** Draw the illustrations. **Step 4:** Run → PASS.
- [ ] **Step 5:** Add a temporary `/paper` route rendering all art on a grid; check visually in the browser preview at 1x and 375px; delete the route.
- [ ] **Step 6:** Commit `feat: add paper-craft illustrations`.

### Task 4: Navigation and footer

**Files:**
- Rewrite: `website/components/layout/header.tsx`, `website/components/layout/footer.tsx`
- Create: `website/components/layout/pill-menu.tsx`, `website/lib/nav.ts`, `website/tests/nav.test.tsx`
- Delete: `website/components/layout/bubble-menu.tsx`

**Interfaces:**
- Produces: `nav: {label, href}[]` = Kits `/kits`, Science `/science`, Field Notes `/field-notes`, About `/about`, Partners `/partners`; `give = { label: "Give", href: "/give" }`.
- Behavior kept from current menu: logo top-left; round button top-right toggles a dropdown of stacked pill links that drop in one by one (stagger 40ms, ease from Global Constraints). Restyled as paper pills with ink outline; "Give" pill terracotta. Closes on link click, Escape, outside click; focus trapped while open; `aria-expanded` on button.

- [ ] **Step 1: Failing tests:** clicking the button sets `aria-expanded="true"` and renders 6 links with the hrefs above; pressing Escape closes it; footer contains links to `site.instagram`, `mailto:${site.email}`, the text "501(c)(3)", and the margin note "made by volunteers, by hand."
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: paper pill menu and footer`.

### Task 5: The box scene (home centerpiece)

**Files:**
- Create: `website/lib/burst.ts`, `website/components/scene/box-scene.tsx`, `website/components/scene/pin-tag.tsx`, `website/components/scene/kit-tabs.tsx`, `website/components/scene/scene-fallback.tsx`, `website/tests/burst.test.ts`, `website/tests/box-scene.test.tsx`

**Interfaces:**
- Consumes: `kits`, `anchor`, `Tool` (Task 2); `toolArt`, `BoxBody`, `BoxFlap` (Task 3).
- Produces:
  ```ts
  type Pose = { x: number; y: number; rotate: number; scale: number; opacity: number } // x,y in % of stage
  type Slot = { x: number; y: number; rotate: number }          // final flat-lay position
  export function layoutFor(bp: "sm"|"lg", count: number): Slot[]
  export function flapAngle(progress: number): number           // 0 → 0°, ≥0.3 → 180° (open)
  export function toolPose(progress: number, index: number, count: number, slot: Slot): Pose
  export function headlineOpacity(progress: number): number     // 1 until 0.3, 0 by 0.5
  export function pinsVisible(progress: number): boolean        // progress ≥ 0.85
  <BoxScene />            // client; 300vh section, sticky 100vh stage
  <KitTabs value onChange /> // 4 paper tabs: name, "$15 / KIT", serves, link "Fund this kit" → site.gofundme
  <PinTag tool open onToggle /> // button with aria-expanded; tag shows name, mono tag, note
  <SceneFallback kit />   // server: <ul> of tools with tag + note (sr-only on desktop JS, visible when no JS)
  ```
- Timeline (from spec): 0–0.3 flaps open; 0.3–0.7 tools fly on arcs (stagger by index, rise above box then fall to slot, rotate ±30° → slot.rotate); 0.7–1 settle; pins at ≥0.85. Before 0.3 tools are hidden inside box (opacity 0, at box centre).
- Stage text at progress 0: Fraunces headline "Healing, through play."; `<MarginNote>` "scroll to open" with drawn arrow; mono `200+ KITS DELIVERED · 100% TO PROGRAMS` (from `impact`).
- Reduced motion or before hydration: render with `progress = 1` and no sticky (section height auto). Kit tabs cross-fade (opacity 0.6s) between kits' flat-lays after the burst; the burst only plays for the Anchor.

- [ ] **Step 1: Failing tests (`burst.test.ts`):**
  - `flapAngle(0)===0`, `flapAngle(0.3)===180`, `flapAngle(1)===180`.
  - `toolPose(0,i,7,slot).opacity===0` for all i; `toolPose(1,i,7,slot)` equals `{x:slot.x,y:slot.y,rotate:slot.rotate,scale:1,opacity:1}`.
  - clamps: `toolPose(-0.5,…)` equals pose at 0; `toolPose(1.7,…)` equals pose at 1.
  - continuity: for p in 0..1 step 0.01, |Δx|,|Δy| between consecutive poses < 15.
  - `layoutFor("sm",7)` and `layoutFor("lg",7)`: all slots within x∈[8,92], y∈[12,88]; no two slots closer than 14 units (sm) / 10 units (lg).
  - `headlineOpacity(0)===1`, `headlineOpacity(0.5)===0`; `pinsVisible(0.84)===false`, `pinsVisible(0.85)===true`.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement `lib/burst.ts`. **Step 4:** Run → PASS.
- [ ] **Step 5: Failing tests (`box-scene.test.tsx`):** `renderToString(<BoxScene/>)` contains "Healing, through play.", "200+", and every Anchor tool `note`; rendering `<PinTag>` and clicking toggles `aria-expanded`; `<KitTabs>` click on "The Circle" calls `onChange("circle")` and shows "$70 / KIT".
- [ ] **Step 6:** Run → FAIL. **Step 7:** Implement components (framer-motion `useScroll({target, offset:["start start","end end"]})`, `useTransform` through the pure functions, `useReducedMotion`; pin buttons min 44×44). **Step 8:** Run → PASS.
- [ ] **Step 9:** Put `<BoxScene/>` in `app/page.tsx`. In the browser preview, scroll through slowly at desktop and 375px, scroll back up, and toggle reduced motion; check `curl -s localhost:3000 | grep -c "VAGAL BRAKE"` ≥ 1.
- [ ] **Step 10:** Commit `feat: box burst scene with kit anatomy`.

### Task 6: Home sections after the box

**Files:**
- Create: `website/lib/mailto.ts`, `website/components/ui/count-up.tsx` (rewrite), `website/components/home/{impact-ledger,story-spread,book,book-cover,partner-inquiry,give-tags}.tsx`, `website/tests/mailto.test.ts`, `website/tests/home-sections.test.tsx`
- Modify: `website/app/page.tsx`

**Interfaces:**
- Consumes: `impact`, `site`, `kits`, `MarginNote`, `Tape`, `PaperCard`.
- Produces:
  ```ts
  export function buildMailto(i: { name: string; org: string; message: string }): string
  // mailto:kgupta1219@gmail.com?subject=<enc "Partner inquiry — {org || name}">&body=<enc "Name: …\nOrganization: …\n\n{message}">
  <CountUp end suffix? />   // SSR/initial render shows final value; animates from 0 only after in-view on client with motion allowed
  <BookCover />             // server: fs.existsSync(public/come-play-with-me-cover.jpg) ? <img> : paper stand-in (title + "Karan Gupta")
  <GiveTags />              // $15 one Anchor Kit, one child; $75 five kits for a shelter intake room; $300 kits + staff training for a partner clinic → site.gofundme
  ```
- Sections and copy are specified in the spec §2–§6 (ledger: 200+, 5+, 100%, $0; story pull-quote and KQED link; book line + Amazon; partner packing list + form with `id="inquire"`; give tags + "100% goes to kits. No salaries. 501(c)(3), tax-deductible.").

- [ ] **Step 1: Failing tests:**
  - `buildMailto({name:"Ana",org:"Q&A House #2",message:"Hi?\nThanks"})` starts with `mailto:kgupta1219@gmail.com?subject=`, decodes back to subject `Partner inquiry — Q&A House #2` and body containing `Organization: Q&A House #2` and `Hi?\nThanks`.
  - empty org → subject `Partner inquiry — Ana`.
  - `renderToString(<ImpactLedger/>)` contains "200+", "5+", "100%", "$0" and not "0+".
  - `<BookCover/>` with the file absent renders text "Come Play With Me" and no `<img>`.
  - `renderToString(<GiveTags/>)` contains "$15", "$75", "$300" and three links to `site.gofundme`.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS.
- [ ] **Step 5:** Assemble `app/page.tsx`: BoxScene → ImpactLedger → StorySpread → Book → PartnerInquiry → GiveTags. Check in browser at desktop and 375px.
- [ ] **Step 6:** Commit `feat: home impact, story, book, partners, and give sections`.

### Task 7: Sub-pages

**Files:**
- Create/rewrite: `website/app/{kits,science,about,partners,give,field-notes}/page.tsx`, `website/app/field-notes/[slug]/page.tsx`, `website/tests/pages.test.tsx`

**Interfaces:**
- Consumes: everything above. `/kits` reuses a static (progress = 1) flat-lay per kit via `<SceneFallback>` + `toolArt`; `/partners` and `/give` reuse `PartnerInquiry` and `GiveTags`; `/about` reuses `StorySpread` and `Book`.
- `/science`: monograph layout — Polyvagal Theory, Neurosequential Model, window of tolerance — copy adapted from the deleted `/science` page (retrieve with `git show 592f14c:website/app/science/page.tsx`), with margin illustrations from `toolArt`.
- `/field-notes/[slug]`: `generateStaticParams` from `fieldNotes`; `notFound()` for unknown slugs; `generateMetadata` title `"{title} · Field Notes"`.
- Each page exports `metadata` with a distinct title.

- [ ] **Step 1: Failing tests:** `generateStaticParams()` returns every field-note slug; rendering the field-notes index lists every title and shows "January 2016" for the KQED entry and no date text for undated ones.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement pages. **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: kits, science, about, partners, give, field notes pages`.

### Task 8: Verify whole site

- [ ] **Step 1:** `npm --prefix website test` → all pass.
- [ ] **Step 2:** `npx --prefix website next build --webpack` → succeeds; every route listed.
- [ ] **Step 3:** `curl -s localhost:3000 | grep -o "200+"` non-empty; `curl -sI localhost:3000/donate` → 308 to `/give`.
- [ ] **Step 4:** Browser preview: every route at desktop and 375px; no horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`); reduced-motion emulation shows open box; menu keyboard-navigable.
- [ ] **Step 5:** Anti-AI audit against Global Constraints banned list (grep for `01`, `grid-cols-3`, `grid-cols-4` in new components; justify or fix each hit).
- [ ] **Step 6:** Commit any fixes `fix: verification pass`.
