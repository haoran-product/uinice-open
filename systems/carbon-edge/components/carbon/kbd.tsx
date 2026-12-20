import * as React from "react"

import { cn } from "@/lib/utils"

/** Kbd · Carbon Edge · 0px sharp Carbon monospace key cap (12px/16px +0.32px) with 1px subtle border on layer-02. */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "ce-meta ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-none border border-(--ce-rule-subtle) border-b-(--ce-rule-strong) bg-(--ce-layer-02) px-1.5 font-ce-mono text-[11px] leading-[16px] font-normal tracking-[0.32px] text-(--ce-ink-secondary) select-none",
        className
      )}
      {...props}
    />
  )
}

export { Kbd }
