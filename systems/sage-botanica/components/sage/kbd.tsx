import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Kbd · Sage Botanica
 * Botanical mini-squircle keyboard cap (`h-[24px] min-w-[24px] rounded-[10px]`) in `--sb-leaf` wash with a 1px
 * `--sb-vein` hairline and `JetBrains Mono` 11px semibold deep herbal ink (zero drop shadow).
 */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "sb-squircle-mini ml-auto inline-flex h-[24px] min-w-[24px] items-center justify-center rounded-[10px] border border-(--sb-vein) bg-(--sb-leaf) px-[7px] font-sb-mono text-[11px] leading-none font-semibold text-(--sb-leaf-ink) shadow-none select-none",
        className
      )}
      {...props}
    />
  )
}

export { Kbd }
