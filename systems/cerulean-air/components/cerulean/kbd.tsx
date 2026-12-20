import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Kbd · Cerulean Air
 * 22px full-pill sunken sky-mist keycap (.ca-pill-tag geometry) with a subtle 1px sky hairline and 11px DM Mono glyph.
 */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "ca-pill-tag ml-auto h-[22px] min-w-[22px] justify-center border border-border/80 bg-(--ca-sunken) px-[7px] font-ca-mono text-[11px] leading-none font-normal text-muted-foreground shadow-[inset_0_1px_0_var(--card)] select-none",
        className
      )}
      {...props}
    />
  )
}

export { Kbd }
