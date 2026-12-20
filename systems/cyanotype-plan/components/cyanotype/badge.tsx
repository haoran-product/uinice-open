import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Badge · Cyanotype Plan
 * Flat 24px architectural technical tag (.hb-pill: 3px drafting radius, 1px hairline border, sentence-case
 * IBM Plex Mono tabular label, zero colored status dots).
 */
const badgeVariants = cva(
  "hb-pill group/badge w-fit shrink-0 justify-center overflow-hidden border border-transparent [&>svg]:pointer-events-none [&>svg]:size-[12px]! [&>svg]:stroke-[1.5]",
  {
    variants: {
      variant: {
        default: "border-(--hb-hair) bg-(--hb-well) text-foreground",
        success: "border-(--hb-success)/35 bg-(--hb-success-bg) text-(--hb-success-ink)",
        warning: "border-(--hb-warning)/35 bg-(--hb-warning-bg) text-(--hb-warning-ink)",
        destructive: "border-destructive/35 bg-(--hb-danger-bg) text-(--hb-danger-ink)",
        ink: "border-(--hb-brand)/40 bg-(--hb-select) font-hb-mono text-[11px] text-(--hb-select-ink)",
        outline: "border-(--hb-rule) bg-transparent text-muted-foreground",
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
