import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Kbd · Terracotta Linen
 * 20px-tall JetBrains Mono keycap on warm linen with a 0.5px 30%-ink hairline and 4px corners (Radius/XS).
 */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "tl-folio-chip ml-auto inline-flex h-[20px] min-w-[20px] items-center justify-center rounded-(--tl-r-xs) border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-(--tl-linen) px-[5px] font-tl-mono text-(length:--tl-text-2xs) leading-none font-medium text-(--tl-ink-2) tabular-nums select-none",
        className
      )}
      {...props}
    />
  )
}

export { Kbd }
