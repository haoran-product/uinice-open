/**
 * Kbd · Linen Echo
 * 20px 6px-radius Fragment Mono keycap badge framed by 10% black border over #FAFAFA linen
 * fill, matching the top-bar Cmd+K search trigger and command shortcuts.
 */

import * as React from "react"

import { cn } from "@/lib/utils"

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "le-figure inline-flex h-[20px] min-w-[20px] items-center justify-center rounded-[6px] border border-(--le-edge) bg-(--le-rail) px-[5px] font-le-mono text-[11px] leading-[16px] font-normal text-(--le-muted) select-none",
        className
      )}
      {...props}
    />
  )
}

export { Kbd }
