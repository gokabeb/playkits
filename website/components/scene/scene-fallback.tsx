import type { Kit } from "@/lib/kits"

// The box scene as plain text: what's in the kit and why.
// Always in the HTML, so search engines and screen readers get the full content.
export function SceneFallback({ kit, className }: { kit: Kit; className?: string }) {
  return (
    <div className={className}>
      <h2>What&apos;s inside {kit.name}</h2>
      <ul>
        {kit.tools.map((t) => (
          <li key={t.id + t.name}>
            {t.name}
            {t.tag ? ` (${t.tag.toLowerCase()})` : ""}: {t.note ?? kit.goal}
          </li>
        ))}
      </ul>
    </div>
  )
}
