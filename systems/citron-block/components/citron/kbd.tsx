import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Kbd · Citron Block
 * Neo-brutal mechanical keycap: 22px tall, 5px corners, 2px solid black border, 2px hard shadow,
 * paper-alt fill and 11px DM Mono bold label.
 */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "cb-frame ml-auto inline-flex h-[22px] min-w-[22px] items-center justify-center bg-paper-alt px-[6px] font-cb-mono text-[11px] leading-[14px] font-bold text-foreground shadow-cb-tight select-none",
        className
      )}
      {...props}
    />
  )
}

export { Kbd }
