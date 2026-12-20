/**
 * Badge · Linen Echo
 * Compact 20px full-pill and 6px micro-label studio tags (11px/16px medium, 0.03px tracking)
 * using translucent wash fills and 1px hairline rings; communicates status with zero colored dots.
 */

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex h-[20px] shrink-0 items-center justify-center gap-[4px] rounded-full px-[8px] font-le-sans text-[11px] leading-[16px] font-medium tracking-[0.03px] whitespace-nowrap transition-colors duration-[75ms] select-none [&_svg]:pointer-events-none [&_svg]:size-[11px]",
  {
    variants: {
      variant: {
        default: "border border-(--le-edge) bg-card text-foreground",
        solid: "bg-primary text-primary-foreground",
        ink: "bg-(--le-ink) text-(--le-canvas)",
        secondary: "bg-(--le-wash) text-(--le-muted)",
        outline: "rounded-[6px] border border-(--le-edge) bg-transparent text-(--le-muted)",
        success: "bg-(--le-ok-tint) text-(--le-ok)",
        warning: "bg-(--le-warn-tint) text-(--le-warn)",
        destructive: "bg-(--le-bad-tint) text-(--le-bad)",
        info: "bg-(--le-info-tint) text-(--le-info)",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  dot: _dot,
  render,
  children,
  ...props
}: useRender.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { dot?: boolean }) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
        children,
      },
      props
    ),
    render,
    state: { slot: "badge" },
  })
}

export { Badge, badgeVariants }
