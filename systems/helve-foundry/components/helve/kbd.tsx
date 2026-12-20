import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Kbd · Helve Foundry
 * Flat 20px Swiss specimen keycap (.ha-keycap): 2px micro-corner, 1px hairline frame, neutral stone surface,
 * and crisp 11px IBM Plex Mono label.
 */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return <kbd data-slot="kbd" className={cn("ha-keycap ha-tnum inline-flex h-[20px] min-w-[20px] items-center justify-center rounded-(--ha-ctl-r) border border-(--ha-hair) bg-(--ha-tray) px-[6px] font-ha-mono text-[11px] leading-none font-medium text-muted-foreground select-none", className)} {...props} />
}

function KbdGroup({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="kbd-group" className={cn("inline-flex items-center gap-[4px]", className)} {...props} />
}

export { Kbd, KbdGroup }
