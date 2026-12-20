import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Badge · Carbon Edge
 * Sharp 0px IBM Carbon status tag (.ce-tag): 24px height, 8px horizontal padding, 12px/16px Regular +0.32px tracking.
 * Communicates state through calm neutral surfaces, 1px hairline borders, and high-contrast text (zero status dots).
 */
const badgeVariants = cva(
  "ce-tag group/badge h-6 w-fit shrink-0 justify-center overflow-hidden rounded-none border px-2 font-ce-mono text-[12px] leading-[16px] [&>svg]:pointer-events-none [&>svg]:size-3.5! [&>svg]:stroke-[1.5]",
  {
    variants: {
      variant: {
        default: "border-(--ce-rule) bg-(--ce-layer-01) text-(--ce-ink-secondary)",
        success: "border-(--ce-rule) bg-(--ce-layer-01) text-(--ce-success)",
        warning: "border-(--ce-rule) bg-(--ce-layer-01) text-(--ce-warning)",
        destructive: "border-(--ce-rule) bg-(--ce-layer-01) text-(--ce-danger)",
        ink: "border-(--ce-brand-tint-border) bg-(--ce-brand-tint) text-(--ce-brand-text)",
        outline: "border-(--ce-rule-strong) bg-transparent text-foreground",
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
  dot: _dot = false,
  render,
  children,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { dot?: boolean }) {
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
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
