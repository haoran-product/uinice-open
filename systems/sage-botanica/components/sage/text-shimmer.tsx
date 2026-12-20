import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TextShimmer / Skeleton · Sage Botanica
 * `TextShimmer` sweeps sage mist across Outfit status copy (`13px font-semibold`); `Skeleton` renders a flat
 * leaf-cut placeholder block (`rounded-[14px] rounded-bl-[20px]`) on the `--sb-leaf` botanical shimmer track.
 * Both freeze under `prefers-reduced-motion`.
 *   <TextShimmer>Thinking…</TextShimmer>  <Skeleton className="h-[14px] w-4/5" />
 */
function TextShimmer({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="text-shimmer"
      className={cn(
        "sb-shimmer-text inline-block font-sb-display text-[13px] leading-[18px] font-semibold tracking-[0.02em]",
        className
      )}
      {...props}
    />
  )
}

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn("sb-shimmer rounded-[14px] rounded-bl-[20px] bg-(--sb-leaf) shadow-none", className)}
      {...props}
    />
  )
}

export { TextShimmer, Skeleton }
