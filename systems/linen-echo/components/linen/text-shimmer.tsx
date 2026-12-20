/**
 * TextShimmer · Linen Echo
 * Quiet near-black ink gradient sweep (.le-shimmer-text) for active synthesis status labels
 * paired with soft 10px-radius black-wash Skeleton placeholders.
 */

import * as React from "react"

import { cn } from "@/lib/utils"

function TextShimmer({ className, children, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="text-shimmer"
      className={cn("le-shimmer-text inline-block font-le-sans text-[14px] leading-[20px] font-medium", className)}
      {...props}
    >
      {children}
    </span>
  )
}

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn("le-skeleton-bar block", className)}
      {...props}
    />
  )
}

export { TextShimmer, Skeleton }
