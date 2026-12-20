import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Kbd · Riso Press
 * A metal type sort: square-cut, 1.5px ink line, 9px mono +12% caps, 18px tall, with a 1px drum-2 plate off register.
 * <Kbd>⌘K</Kbd>
 */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "ml-auto inline-grid h-[18px] min-w-[18px] place-items-center border-[1.5px] border-current px-[4px] font-dr-mono text-[9px] leading-none font-bold tracking-[0.12em] text-muted-foreground uppercase shadow-[1px_1px_0_0_var(--dr-ink-blue)] select-none",
        className
      )}
      {...props}
    />
  )
}

export { Kbd }
