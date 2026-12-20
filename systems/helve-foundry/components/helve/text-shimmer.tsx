import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TextShimmer / Skeleton · Helve Foundry
 * TextShimmer sweeps carbon contrast across  IBM Plex Mono status copy (.ha-meta);
 * Skeleton prints a square-cut hairline-framed archival proof bar (.ha-shimmer) on --ha-tray stock.
 */
function TextShimmer({ className, children, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="text-shimmer"
      className={cn(
        "ha-shimmer-text ha-meta inline-flex items-center gap-[6px] rounded-(--ha-ctl-r) ha-hair-b pb-[2px] font-ha-mono text-[11px] font-medium",
        className
      )}
      {...props}
    >
      <span aria-hidden className="inline-block size-[5px] shrink-0 rounded-(--ha-ctl-r) bg-primary" />
      {children}
    </span>
  )
}

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn("ha-shimmer ha-ruler rounded-(--ha-ctl-r) border border-(--ha-hair) border-t-(--ha-ink-line)/40 bg-(--ha-tray)", className)}
      {...props}
    />
  )
}

export { TextShimmer, Skeleton }
