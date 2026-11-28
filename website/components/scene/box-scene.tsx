"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion"
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion"
import { anchor, kits, type Kit, type KitSlug } from "@/lib/kits"
import { impact } from "@/lib/impact"
import {
  flapAngle,
  headlineOpacity,
  layoutFor,
  pinsVisible,
  toolPose,
  type Breakpoint,
  type Slot,
} from "@/lib/burst"
import { toolArt, BoxBack, BoxBody, BoxFlap, BOX_VIEWBOX } from "@/components/paper"
import { MarginNote } from "@/components/ui/margin-note"
import { PinTag, TagCard } from "./pin-tag"
import { KitTabs } from "./kit-tabs"
import { SceneFallback } from "./scene-fallback"
import { cn } from "@/lib/utils"

const toolSize = "aspect-square w-[22vw] max-w-[110px] md:w-[clamp(84px,9.5vw,150px)] md:max-w-none"

/** The open box, the same size and place in both layers so they line up exactly. */
const boxFrame = "absolute bottom-[3%] left-1/2 w-[64vw] max-w-[560px] -translate-x-1/2 md:w-[34vw]"

function useBreakpoint(): Breakpoint {
  const [bp, setBp] = useState<Breakpoint>("lg")
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    const update = () => setBp(mq.matches ? "lg" : "sm")
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])
  return bp
}

export function BoxScene() {
  const section = useRef<HTMLElement>(null)
  const reduce = usePrefersReducedMotion()
  const bp = useBreakpoint()
  const [progress, setProgress] = useState(0)
  const [kitSlug, setKitSlug] = useState<KitSlug>("anchor")
  const [openPin, setOpenPin] = useState<number | null>(null)

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] })
  useMotionValueEvent(scrollYProgress, "change", (v) => setProgress(v))

  // Reduced motion: the box is simply open, with no scroll-driven scene.
  const p = reduce ? 1 : progress
  const landed = pinsVisible(p)
  const kit = kits.find((k) => k.slug === kitSlug)!

  // Switching kits only makes sense once the Anchor has landed; scrolling back up resets it.
  useEffect(() => {
    if (!landed) {
      setKitSlug("anchor")
      setOpenPin(null)
    }
  }, [landed])

  const angle = flapAngle(p)

  return (
    <section
      ref={section}
      aria-label="Inside a Playkit"
      data-scene-track
      className={cn("relative", reduce ? "" : "h-[320vh]")}
    >
      <div data-scene-sr>
        <SceneFallback kit={anchor} className="sr-only" />
      </div>

      <div
        data-scene-stage
        className={cn(
          "relative h-[100svh] min-h-[620px] overflow-hidden",
          !reduce && "sticky top-0",
        )}
      >
        {/* Headline: present at the start, gone by the time tools land. */}
        <div
          className="absolute left-[6%] right-[6%] top-[13%] z-40 md:right-auto md:top-[16%]"
          style={{ opacity: headlineOpacity(p), pointerEvents: headlineOpacity(p) > 0.2 ? "auto" : "none" }}
        >
          <h1 className="font-display text-[clamp(3.2rem,9vw,8.5rem)] font-normal leading-[0.88]">
            <span className="block">Healing,</span> <span className="block">through play.</span>
          </h1>
          <p className="mt-6 max-w-[36ch] text-lg leading-relaxed text-ink-soft">
            A Playkit is a small box of play tools, each one chosen for how it helps a child&apos;s body find
            calm. Volunteers design them, donors fund them, and partner organizations put them in
            children&apos;s hands.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <span className="inline-block -rotate-2 border-[1.5px] border-terracotta px-2.5 py-1 font-mono text-sm text-terracotta">
              {`${impact.kitsDelivered}+ kits delivered`}
            </span>
            <span className="inline-block rotate-1 border-[1.5px] border-sage px-2.5 py-1 font-mono text-sm text-[#5d6b50]">
              100% to programs
            </span>
          </div>
        </div>

        {/* Scroll cue, pointing at the box. */}
        <div
          aria-hidden
          className="absolute bottom-[34%] right-[7%] z-40 hidden flex-row-reverse items-end gap-1 md:flex lg:right-[16%]"
          style={{ opacity: reduce ? 0 : 1 - Math.min(1, p / 0.08) }}
        >
          <MarginNote className="text-2xl" rotate={3}>
            scroll to open
          </MarginNote>
          <svg viewBox="0 0 80 60" className="h-12 w-16 translate-y-6 -scale-x-100 text-ink">
            <path
              d="M4 8 C 30 6, 52 18, 66 46 M56 40 L 66 47 L 70 35"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Back layer: inside of the box and the flaps that fold behind the tools. */}
        <svg viewBox={BOX_VIEWBOX} aria-hidden className={cn(boxFrame, "z-10 overflow-visible")}>
          <BoxBack />
          <BoxFlap side="left" angle={angle} />
          <BoxFlap side="right" angle={angle} />
          <BoxFlap side="back" angle={angle} />
        </svg>

        {/* The tools. */}
        <div className="absolute inset-0 z-20">
          {kitSlug === "anchor" ? (
            <Tools kit={anchor} bp={bp} progress={p} landed={landed} openPin={openPin} setOpenPin={setOpenPin} />
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={kitSlug}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Tools kit={kit} bp={bp} progress={1} landed openPin={openPin} setOpenPin={setOpenPin} />
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        {/* Front layer: the front wall, so tools rise from behind it. */}
        <svg viewBox={BOX_VIEWBOX} aria-hidden className={cn(boxFrame, "z-30 overflow-visible")}>
          <BoxBody />
          {kitSlug === "anchor" && <BoxFlap side="front" angle={angle} />}
        </svg>

        {/* Phones: the open tag slides up as a card over the bottom of the scene. */}
        <AnimatePresence>
          {bp === "sm" && openPin !== null && kit.tools[openPin] && (
            <motion.div
              key={kit.slug + openPin}
              role="note"
              className="absolute inset-x-4 bottom-4 z-50"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16, transition: { duration: 0.2 } }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <TagCard tool={kit.tools[openPin]} fallback={kit.goal} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Once landed: pick a kit (desktop: takes the headline's place, top-left). */}
        <motion.div
          className="absolute left-[4%] top-[15%] z-40 hidden md:block"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: landed ? 1 : 0, y: landed ? 0 : 12 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ pointerEvents: landed ? "auto" : "none" }}
          inert={!landed}
        >
          <MarginNote className="mb-3 ml-2" rotate={-3}>
            tap a number to see why it&apos;s in the box
          </MarginNote>
          <KitTabs
            value={kitSlug}
            onChange={(s) => {
              setKitSlug(s)
              setOpenPin(null)
            }}
            className="w-[min(27rem,34vw)]"
          />
        </motion.div>
      </div>

      {/* Phones: kit tabs sit under the stage. */}
      <div
        data-scene-tabs
        className={cn("relative z-40 px-4 pb-6 transition-opacity duration-500 md:hidden", !landed && "opacity-40")}
        inert={!landed}
      >
        <MarginNote className="mb-3 ml-1" rotate={-2}>
          tap a number to see why it&apos;s in the box
        </MarginNote>
        <KitTabs
          value={kitSlug}
          onChange={(s) => {
            setKitSlug(s)
            setOpenPin(null)
          }}
        />
      </div>

      <noscript>
        {/* Without JS nothing scrolls the scene: drop the track and the sticky stage so the list reads below it. */}
        <style>{`[data-scene-track]{height:auto!important}[data-scene-stage]{position:relative!important}[data-scene-sr],[data-scene-tabs]{display:none!important}`}</style>
        <SceneFallback kit={anchor} className="mx-auto max-w-2xl px-6 py-10" />
      </noscript>
    </section>
  )
}

function Tools({
  kit,
  bp,
  progress,
  landed,
  openPin,
  setOpenPin,
}: {
  kit: Kit
  bp: Breakpoint
  progress: number
  landed: boolean
  openPin: number | null
  setOpenPin: (n: number | null) => void
}) {
  const slots: Slot[] = layoutFor(bp, kit.tools.length)
  return (
    <>
      {kit.tools.map((tool, i) => {
        const slot = slots[i]
        const pose = toolPose(progress, i, kit.tools.length, slot)
        const Art = toolArt[tool.id]
        const isOpen = openPin === i
        return (
          <div
            key={tool.id + tool.name}
            className={cn("absolute", toolSize, isOpen ? "z-30" : "z-0")}
            style={{
              left: `${pose.x}%`,
              top: `${pose.y}%`,
              opacity: pose.opacity,
              transform: `translate(-50%, -50%) rotate(${pose.rotate}deg) scale(${pose.scale})`,
              willChange: "transform, opacity",
            }}
          >
            <Art label={tool.name} className="h-full w-full" />
            <div
              className="absolute -right-3 -top-3"
              style={{
                transform: `rotate(${-pose.rotate}deg)`,
                opacity: landed ? 1 : 0,
                pointerEvents: landed ? "auto" : "none",
                transition: "opacity 0.6s",
              }}
              inert={!landed}
            >
              <PinTag
                number={i + 1}
                tool={tool}
                open={isOpen}
                onToggle={() => setOpenPin(isOpen ? null : i)}
                side={slot.x > 55 ? "left" : "right"}
                fallback={kit.goal}
                showTag={bp === "lg"}
              />
            </div>
          </div>
        )
      })}
    </>
  )
}
