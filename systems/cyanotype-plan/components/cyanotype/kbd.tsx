import * as React from "react"

import { cn } from "@/lib/utils"

/** Kbd · Cyanotype Plan · 23px blueprint key chip (.hb-key-chip, 6px radius, 1px rule) in IBM Plex Mono. */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "hb-key-chip ml-auto min-w-[23px] justify-center border border-(--hb-rule) bg-(--hb-well) px-[7px] text-muted-foreground select-none",
        className
      )}
      {...props}
    />
  )
}

export { Kbd }
