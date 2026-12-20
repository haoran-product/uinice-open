import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Kbd · Helios HUD
 * Console keycap tag: 20px tall, square 1px frame, mono 9.5px uppercase legend in brand gold,
 * with a 4px TR + BL chamfer (.hh-cut) and a 1.5px bottom keybed edge.
 * Usage: <Kbd>⌘K</Kbd>
 */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "hh-cut ml-auto inline-flex h-(--hh-ctl-xs) min-w-(--hh-ctl-xs) items-center justify-center gap-0.5 border border-b-(length:--hh-frame) border-input bg-surface-2 px-[5px] font-hh-mono text-hh-meta leading-none font-bold tracking-[0.06em] uppercase text-(--hh-brand-text) select-none [--hh-c:var(--hh-cut-xs)]",
        className
      )}
      {...props}
    />
  )
}

export { Kbd }
