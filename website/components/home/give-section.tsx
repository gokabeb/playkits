import { GiveTags } from "./give-tags"

export function GiveSection() {
  return (
    <section aria-labelledby="give-title" className="mx-auto max-w-[72rem] px-4 pb-10 pt-24 sm:px-8">
      <h2 id="give-title" className="text-center font-display text-5xl leading-[0.95] sm:text-6xl">
        Put a box in a child&apos;s hands
      </h2>
      <p className="mx-auto mt-5 max-w-[46ch] text-center text-lg text-ink-soft">
        100% goes to kits. No salaries. Playkits.org is a 501(c)(3), so your gift is tax-deductible.
      </p>
      <div className="mt-14">
        <GiveTags />
      </div>
    </section>
  )
}
