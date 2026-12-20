import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TextShimmer / Skeleton · Cyanotype Plan
 * TextShimmer sweeps luminous blueprint cyan across  IBM Plex Mono coordinate telemetry (.hb-coord).
 * Skeleton renders a dashed-perimeter 4px drafting placeholder (.hb-shimmer + .hb-grid). Both honor reduced motion.
 *   <TextShimmer>Thinking…</TextShimmer>  <Skeleton className="h-3 w-4/5" />
 */
function TextShimmer({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="text-shimmer"
      className={cn("hb-shimmer-text hb-coord inline-block font-semibold tracking-[0.06em]", className)}
      {...props}
    />
  )
}

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn("hb-shimmer hb-zone hb-grid rounded-(--hb-r-ctl) border-[0.5px] border-dashed border-(--hb-dash)/70", className)}
      {...props}
    />
  )
}

export { TextShimmer, Skeleton }
