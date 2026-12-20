import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TextShimmer / Skeleton · Cerulean Air
 * Airy sky-mist shimmer sweep for streaming AI reasoning copy (.ca-shimmer-text)
 * and rounded-full pill / 24px card-radius placeholder blocks (.ca-shimmer).
 */
function TextShimmer({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="text-shimmer"
      className={cn("ca-shimmer-text inline-block font-ca-display text-[13px] font-normal tracking-[-0.005em]", className)}
      {...props}
    />
  )
}

function Skeleton({
  className,
  shape = "pill",
  ...props
}: React.ComponentProps<"div"> & { shape?: "pill" | "card" | "circle" }) {
  return (
    <div
      data-slot="skeleton"
      data-shape={shape}
      aria-hidden
      className={cn(
        "ca-shimmer bg-(--ca-well)/75",
        shape === "card" ? "rounded-[24px]" : "rounded-full",
        className
      )}
      {...props}
    />
  )
}

export { TextShimmer, Skeleton }
