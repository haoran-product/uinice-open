import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Badge · Sage Botanica
 * Measured from Sage Botanica's 56×21 rating pill (r=12, 12px semibold): 21px tall, 12px rounded capsule with 8px side pad.
 * Semantic variants use solid botanical fills with crisp white ink (success green, warm clay warning, terracotta-red destructive);
 * default uses sage wash, ink uses solid herbal sage primary, and outline uses a 1px stem stroke.
 */
const badgeVariants = cva(
  "group/badge inline-flex h-[21px] w-fit shrink-0 items-center justify-center gap-[5px] overflow-hidden rounded-[12px] px-[8px] text-[12px] leading-none font-semibold whitespace-nowrap [&>svg]:pointer-events-none [&>svg]:stroke-[1.75] [&>svg]:size-[12px]!",
  {
    variants: {
      variant: {
        default: "bg-(--sb-leaf) text-(--sb-leaf-ink)",
        success: "bg-(--sb-success-pill) text-white",
        warning: "bg-(--sb-warning-pill) text-white",
        destructive: "bg-(--sb-danger-fill) text-white",
        ink: "bg-primary text-primary-foreground",
        outline: "border border-(--sb-stem) bg-card text-(--sb-brand-text)",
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
  dot = false,
  render,
  children,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { dot?: boolean }) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
        children: (
          <>
            {dot && <i data-slot="badge-dot" className="inline-block size-[5px] rounded-full bg-current opacity-90" />}
            {children}
          </>
        ),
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
