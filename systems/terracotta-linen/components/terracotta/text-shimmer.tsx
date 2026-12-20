import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TextShimmer / Skeleton · Terracotta Linen
 * Warm charcoal-to-linen sweep over live status text (`TextShimmer`) and 8px-radius parchment shimmer blocks
 * (`Skeleton`) with a faint 0.5px warm hairline; both pause under `prefers-reduced-motion`.
 *   <TextShimmer>Thinking…</TextShimmer>  <Skeleton className="h-[14px] w-4/5" />
 */
function TextShimmer({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="text-shimmer"
      className={cn("tl-shimmer-text tl-meta inline-block text-(length:--tl-text-body) leading-(--tl-leading) font-medium text-(--tl-ink-2)", className)}
      {...props}
    />
  )
}

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn("tl-shimmer tl-folio-well rounded-(--tl-r-ctrl) border-(length:--tl-hair-w) border-(--tl-hair)/60 bg-(--tl-parchment)", className)}
      {...props}
    />
  )
}

export { TextShimmer, Skeleton }
