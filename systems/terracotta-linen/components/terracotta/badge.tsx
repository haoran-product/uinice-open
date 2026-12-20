import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Badge · Terracotta Linen
 * Measured 6px squircle text-only semantic tag (24px tall, 8px horizontal padding) paired with 0.5px borders
 * and calm paper washes (olive success, ochre warning, crimson destructive, slate info, terracotta wash).
 * Zero colored status dots.
 */
const badgeVariants = cva(
  "tl-tag group/badge w-fit shrink-0 justify-center overflow-hidden [&>svg]:pointer-events-none [&>svg]:size-[12px]! [&>svg]:stroke-[1.5]",
  {
    variants: {
      variant: {
        default: "border-(--tl-hair-mid) bg-(--tl-linen) text-(--tl-ink-2)",
        success: "border-(--tl-success-border)/50 bg-(--tl-success-soft) text-(--tl-success)",
        warning: "border-(--tl-warning-border)/50 bg-(--tl-warning-soft) text-(--tl-warning)",
        destructive: "border-(--tl-danger-border)/50 bg-(--tl-danger-soft) text-(--tl-danger-ink)",
        info: "border-(--tl-info-border)/50 bg-(--tl-info-soft) text-(--tl-info)",
        ink: "border-(--tl-wash-line) bg-(--tl-wash) text-(--tl-wash-ink)",
        outline: "border-(--tl-hair-mid) bg-transparent text-(--tl-ink-2)",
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
  dot,
  render,
  children,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { /** Ignored: Terracotta Linen renders text-only semantic tags without colored status dots. */ dot?: boolean }) {
  void dot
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
