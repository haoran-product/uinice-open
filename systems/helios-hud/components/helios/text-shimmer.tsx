import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TextShimmer / Skeleton · Helios HUD
 * TextShimmer: a live telemetry readout — a blinking 7px square status dot, then the text swept muted → cyan → amber in Azeret Mono.
 * Use it for transient machine status ("Thinking…", "Generating report…"); the dot and sweep both stop under prefers-reduced-motion.
 * Skeleton: a shimmer placeholder bar inside a uniform 1px hair frame; set the height and width with className.
 *   <TextShimmer>Thinking…</TextShimmer>  <Skeleton className="h-3 w-4/5" />
 */
function TextShimmer({ className, children, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="text-shimmer"
      className={cn("inline-flex items-baseline gap-(--hh-gap-led) font-hh-mono tracking-[0.02em]", className)}
      {...props}
    >
      <span aria-hidden className="hh-dot hh-ping translate-y-[-1px] self-center text-primary" />
      <span className="hh-shimmer-text min-w-0">{children}</span>
    </span>
  )
}

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn(
        "hh-shimmer rounded-none border-(length:--hh-hair) border-border",
        className
      )}
      {...props}
    />
  )
}

export { TextShimmer, Skeleton }
