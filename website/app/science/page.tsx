import type { Metadata } from "next"
import { PageHeader } from "@/components/ui/page-header"
import { Photo } from "@/components/ui/photo"
import { photos } from "@/lib/photos"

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
    photo: photos.bigBubble,
  },
  {
    name: "Ground",
    system: "proprioception",
    body: "Squeezing, pressing and kneading give the body clear signals about where it is. Putty and clay pull attention back into the hands.",
    photo: photos.putty,
  },
  {
    name: "Connect",
    system: "safe emotional distance",
    body: "A puppet or a plush can say what a child can't yet say themselves. The feeling gets a voice without the child having to be the one holding it.",
    photo: photos.plush,
  },
  {
    name: "Think",
    system: "executive function",
    body: "Once the body is settled, the thinking brain comes back online. Games and mandalas give it something to plan, follow and finish.",
    photo: photos.coloring,
  },
]

export default function SciencePage() {
  return (
    <main>
      <PageHeader title="Start with the body" photo={photos.bigBubble}>
        Trauma lives in the body before it lives in words. That is why every Playkit starts with breath,
        touch and movement, and gets to talking later.
      </PageHeader>

      {/* Three brains */}
      <section aria-labelledby="brains-title">
        <div className="wrap grid items-center gap-14 py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="brains-title" className="title">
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
      <section aria-labelledby="layers-title" className="bg-sky">
        <div className="wrap py-20">
          <div className="max-w-[46rem]">
            <h2 id="layers-title" className="title">
              So the kits work from the bottom up
            </h2>
            <p className="mt-6 text-lg leading-relaxed">
              Bottom-up regulation activates the parasympathetic nervous system, the body&apos;s rest-and-repair
              mode. Each layer of a kit leans on the one under it.
            </p>
          </div>
          <ol className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {layers.map((layer) => (
              <li key={layer.name}>
                <Photo photo={layer.photo} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="aspect-square w-full rounded-lg" />
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">{layer.name}</h3>
                <p className="text-ink-soft">{`Works through ${layer.system}`}</p>
                <p className="mt-3 leading-relaxed">{layer.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Window of tolerance */}
      <section aria-labelledby="window-title" className="wrap py-20">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="window-title" className="title">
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
      <section aria-labelledby="vagus-title">
        <div className="wrap grid gap-10 py-20 lg:grid-cols-12">
          <h2 id="vagus-title" className="title lg:col-span-4">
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
  const row = "mx-auto flex h-24 items-center justify-center rounded-lg text-2xl font-semibold"
  return (
    <div aria-hidden className="space-y-2">
      <div className={`${row} w-1/2 bg-sky`}>Thinking</div>
      <div className={`${row} w-3/4 bg-sun/50`}>Feeling</div>
      <div className={`${row} w-full bg-sun`}>Survival</div>
      <p className="pt-2 text-center text-ink-soft">The kits start at the bottom and work up.</p>
    </div>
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
        <rect x="0" y="0" width="640" height="90" fill="var(--sun)" opacity="0.45" />
        <rect x="0" y="90" width="640" height="120" fill="var(--sky)" />
        <rect x="0" y="210" width="640" height="90" fill="var(--ink)" opacity="0.14" />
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
        <dt className="text-lg font-semibold">Hyperarousal</dt>
        <dd className="text-ink-soft">panic, rage, overwhelm</dd>
        <dt className="text-lg font-semibold">The window</dt>
        <dd className="text-ink-soft">safe, regulated, able to learn and heal</dd>
        <dt className="text-lg font-semibold">Hypoarousal</dt>
        <dd className="text-ink-soft">shutdown, numbness, dissociation</dd>
      </dl>
    </div>
  )
}
