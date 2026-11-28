import type { Kit } from "@/lib/kits"
import { toolArt } from "@/components/paper"
import { cn } from "@/lib/utils"

// A field-guide plate: every tool in a kit, drawn and captioned with why it's there.
const tilt = [-3, 2, -1.5, 3, -2, 1, -2.5]

export function KitPlate({ kit, className }: { kit: Kit; className?: string }) {
  return (
    <ol className={cn("grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3", className)}>
      {kit.tools.map((tool, i) => {
        const Art = toolArt[tool.id]
        return (
          <li key={tool.id + tool.name} className={cn("flex flex-col", i % 3 === 1 && "sm:mt-10")}>
            <div className="mx-auto aspect-square w-28 sm:w-32" style={{ transform: `rotate(${tilt[i % tilt.length]}deg)` }}>
              <Art label={tool.name} className="h-full w-full" />
            </div>
            <p className="mt-4 font-display text-lg leading-tight">
              <span className="mr-1.5 font-hand text-xl text-ink-soft">fig. {i + 1}</span>
              {tool.name}
            </p>
            {tool.note && <p className="mt-1.5 text-[15px] leading-snug text-ink-soft">{tool.note}</p>}
          </li>
        )
      })}
    </ol>
  )
}
