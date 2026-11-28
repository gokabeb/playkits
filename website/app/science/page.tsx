import type { Metadata } from "next"
import { PageHeader } from "@/components/ui/page-header"
import { MarginNote } from "@/components/ui/margin-note"
import { Bubbles, Mandala, Pinwheel, Plush, Putty } from "@/components/paper/anchor-tools"

export const metadata: Metadata = {
  title: "The science | Playkits.org",
  description:
    "Why the kits start with the body: bottom-up regulation, the vagus nerve, and the window of tolerance.",
}

// The order matters: each layer needs the one beneath it, so the kits climb from the body up.
const layers = [
  {
    name: "Calm",
    system: "the vagal brake",
    body: "A long, slow breath out slows the heart and tells the body it's safe. Bubbles and pinwheels make that breath into a game.",
    art: [Bubbles, Pinwheel],
  },
  {
    name: "Ground",
    system: "proprioception",
    body: "Squeezing, pressing and kneading give the body clear signals about where it is. Putty and clay pull attention back into the hands.",
    art: [Putty],
  },
  {
    name: "Connect",
    system: "safe emotional distance",
    body: "A puppet or a plush can say what a child can't yet say themselves. The feeling gets a voice without the child having to be the one holding it.",
    art: [Plush],
  },
  {
    name: "Think",
    system: "executive function",
    body: "Once the body is settled, the thinking brain comes back online. Games and mandalas give it something to plan, follow and finish.",
    art: [Mandala],
  },
]

export default function SciencePage() {
  return (
    <main className="pb-10">
      <PageHeader title="Start with the body" note="the short version of a long literature">
        Trauma lives in the body before it lives in words. That is why every Playkit starts with breath,
        touch and movement, and gets to talking later.
      </PageHeader>

      {/* Three brains */}
      <section aria-labelledby="brains-title" className="border-t border-ink/15">
        <div className="mx-auto grid max-w-[88rem] items-center gap-14 px-4 py-20 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="brains-title" className="font-display text-4xl leading-[1] sm:text-5xl">
              One brain, built in three layers
            </h2>
            <p className="mt-6 text-lg leading-relaxed">
              The <strong className="font-medium">Survival brain</strong> keeps us breathing and watches for
              danger. The <strong className="font-medium">Feeling brain</strong> tags what happens to us with
              emotion. The <strong className="font-medium">Thinking brain</strong> plans, reasons and learns.
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              Trauma dysregulates the lower layers first. While they are sounding the alarm, the top layer has
              very little to work with, so a cognitive intervention can&apos;t land until the body feels safe.
            </p>
          </div>
          <figure className="lg:col-span-6 lg:col-start-7">
            <BrainLayers />
            <figcaption className="sr-only">
              Three stacked layers: Survival brain at the base, Feeling brain in the middle, Thinking brain on
              top.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Bottom-up */}
      <section aria-labelledby="layers-title" className="bg-paper-deep">
        <div className="mx-auto max-w-[88rem] px-4 py-20 sm:px-8">
          <div className="max-w-[46rem]">
            <h2 id="layers-title" className="font-display text-4xl leading-[1] sm:text-5xl">
              So the kits work from the bottom up
            </h2>
            <p className="mt-6 text-lg leading-relaxed">
              Bottom-up regulation activates the parasympathetic nervous system, the body&apos;s rest-and-repair
              mode. Each layer of a kit leans on the one under it.
            </p>
          </div>
          <ol className="mt-14 flex flex-col-reverse gap-6 lg:flex-row lg:items-end lg:gap-5">
            {layers.map((layer, i) => (
              <li
                key={layer.name}
                className="grain paper-shadow relative flex-1 bg-paper p-6"
                style={{ marginBottom: `${i * 2.5}rem` }}
              >
                <div className="flex h-20 gap-2">
                  {layer.art.map((Art, j) => (
                    <Art key={j} className="aspect-square h-full" />
                  ))}
                </div>
                <h3 className="mt-5 font-display text-3xl">{layer.name}</h3>
                <p className="font-hand text-xl text-ink-soft">{layer.system}</p>
                <p className="mt-3 leading-relaxed">{layer.body}</p>
              </li>
            ))}
          </ol>
          <MarginNote className="mt-6 text-right lg:mr-10" rotate={2}>
            the body first, then the feelings, then the thinking
          </MarginNote>
        </div>
      </section>

      {/* Window of tolerance */}
      <section aria-labelledby="window-title" className="mx-auto max-w-[88rem] px-4 py-20 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="window-title" className="font-display text-4xl leading-[1] sm:text-5xl">
              Widening the window
            </h2>
            <p className="mt-6 text-lg leading-relaxed">
              Every child has a window of tolerance: the zone where they feel safe enough to learn and heal.
              Trauma narrows it. Above it is panic; below it, shutdown. The tools in a kit help a child find
              their way back inside, and over time, make the window wider.
            </p>
          </div>
          <figure className="lg:col-span-8">
            <WindowChart />
          </figure>
        </div>
      </section>

      {/* Vagus nerve */}
      <section aria-labelledby="vagus-title" className="border-t border-ink/15">
        <div className="mx-auto grid max-w-[88rem] gap-10 px-4 py-20 sm:px-8 lg:grid-cols-12">
          <h2 id="vagus-title" className="font-display text-4xl leading-[1] sm:text-5xl lg:col-span-4">
            Why breath comes first
          </h2>
          <div className="text-lg leading-relaxed lg:col-span-6 lg:col-start-6">
            <p>
              The vagus nerve runs from the brainstem down through the heart, lungs and gut. A slow exhale
              presses on its brake: heart rate variability rises, breathing steadies, and the gut-brain axis
              gets the message that the danger has passed.
            </p>
            <p className="mt-4">
              It is the one part of the stress response a child can reach on purpose, and a pinwheel is a very
              good reason to breathe out slowly.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

function BrainLayers() {
  const label = "font-hand text-[22px]"
  return (
    <svg viewBox="0 0 460 320" className="paper-art w-full" aria-hidden>
      {/* Survival */}
      <path d="M40 250 C 60 214, 400 210, 420 252 C 424 290, 50 300, 40 250 Z" fill="var(--kraft)" stroke="var(--ink)" strokeWidth="1.5" />
      {/* Feeling */}
      <path d="M80 182 C 100 140, 370 138, 384 184 C 388 222, 96 230, 80 182 Z" fill="var(--blush)" stroke="var(--ink)" strokeWidth="1.5" />
      {/* Thinking */}
      <path d="M120 112 C 140 54, 330 52, 346 112 C 350 150, 132 156, 120 112 Z" fill="var(--sage)" stroke="var(--ink)" strokeWidth="1.5" />
      <text x="232" y="110" textAnchor="middle" className={label} fill="var(--ink)">thinking</text>
      <text x="232" y="190" textAnchor="middle" className={label} fill="var(--ink)">feeling</text>
      <text x="232" y="262" textAnchor="middle" className={label} fill="var(--ink)">survival</text>
      {/* a pencil arrow climbing the stack */}
      <path d="M440 280 C 452 200, 440 120, 392 70 M398 84 L 390 68 L 406 70" fill="none" stroke="var(--terracotta)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <text x="452" y="170" textAnchor="middle" className="font-hand text-[18px]" fill="var(--terracotta)" transform="rotate(-80 452 170)">
        kits start here, and climb
      </text>
    </svg>
  )
}

function WindowChart() {
  return (
    <div>
      <svg viewBox="0 0 640 300" className="w-full" role="img" aria-labelledby="window-chart-title">
        <title id="window-chart-title">
          A line drifting over time between hyperarousal above, the window of tolerance in the middle, and
          hypoarousal below.
        </title>
        <rect x="0" y="0" width="640" height="90" fill="var(--terracotta)" opacity="0.16" />
        <rect x="0" y="90" width="640" height="120" fill="var(--sage)" opacity="0.22" />
        <rect x="0" y="210" width="640" height="90" fill="var(--dusty)" opacity="0.2" />
        <path d="M0 90 H 640 M0 210 H 640" stroke="var(--ink)" strokeWidth="1" strokeDasharray="4 5" />
        <path
          d="M10 150 C 60 100, 90 40, 140 50 C 190 60, 180 170, 230 250 C 270 300, 310 210, 350 170 C 390 130, 430 120, 480 150 C 530 180, 570 140, 630 150"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <dl className="mt-6 grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-x-6">
        <dt className="font-display text-xl">Hyperarousal</dt>
        <dd className="text-ink-soft">panic, rage, overwhelm</dd>
        <dt className="font-display text-xl">The window</dt>
        <dd className="text-ink-soft">safe, regulated, able to learn and heal</dd>
        <dt className="font-display text-xl">Hypoarousal</dt>
        <dd className="text-ink-soft">shutdown, numbness, dissociation</dd>
      </dl>
    </div>
  )
}
