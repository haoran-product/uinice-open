import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TextShimmer / Skeleton · Riso Press
 * TextShimmer sweeps drum-1 carmine across muted ink for live pre-press labels; Skeleton prints a square-cut paper proof bar (.dr-shimmer).
 * Motion stops automatically under prefers-reduced-motion.
 * <TextShimmer>Calibrating plates…</TextShimmer>  <Skeleton className="h-[12px] w-4/5" />
 */
function TextShimmer({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="text-shimmer"
      className={cn("dr-shimmer-text inline-block font-dr-mono tracking-[0.12em]", className)}
      {...props}
    />
  )
}

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn("dr-shimmer rounded-none border border-foreground/20", className)}
      {...props}
    />
  )
}

export { TextShimmer, Skeleton }
