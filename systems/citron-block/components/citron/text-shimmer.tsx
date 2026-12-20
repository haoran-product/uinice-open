import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TextShimmer / Skeleton · Citron Block
 * Skeleton measured from the kit: 2px solid black bordered 5px-radius shimmer block (.cb-shimmer .cb-frame).
 * TextShimmer sweeps ink across live status copy ("Thinking…"); both freeze under prefers-reduced-motion.
 */
function TextShimmer({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="text-shimmer" className={cn("cb-shimmer-text inline-block font-bold", className)} {...props} />
}

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="skeleton" aria-hidden className={cn("cb-shimmer cb-frame", className)} {...props} />
}

export { TextShimmer, Skeleton }
