import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TextShimmer / Skeleton · Carbon Edge
 * TextShimmer sweeps Carbon ink over live status copy (`.ce-shimmer-text`, 12px/14px IBM Plex Sans);
 * Skeleton renders a razor-sharp 0px Carbon placeholder block (`.ce-shimmer`, `rounded-none`).
 * Both halt animation automatically under `prefers-reduced-motion`.
 *   <TextShimmer>Thinking…</TextShimmer>  <Skeleton className="h-3 w-4/5" />
 */
function TextShimmer({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="text-shimmer"
      className={cn("ce-shimmer-text inline-block font-ce-sans text-[12px] leading-[16px] font-semibold tracking-[0.32px]", className)}
      {...props}
    />
  )
}

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn("ce-shimmer block rounded-none border border-(--ce-rule)/50 bg-(--ce-layer-01)", className)}
      {...props}
    />
  )
}

export { TextShimmer, Skeleton }
