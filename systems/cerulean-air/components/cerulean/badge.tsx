import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Badge · Cerulean Air
 * 26px full-pill metadata and status chip calibrated to Cerulean Air (px 10px, gap 6px, 12px regular label, 8px dot).
 * default = sunken sky-mist chip (.ca-pill-tag); ink = deep ocean-slate callout pill (.ca-callout-pill);
 * success / warning / destructive = soft status washes (--ca-up-tint, --ca-warn-tint, --ca-down-tint).
 */
const badgeVariants = cva(
  "group/badge inline-flex h-[26px] w-fit shrink-0 items-center justify-center gap-[6px] overflow-hidden rounded-full px-[10px] text-[12px] leading-none font-normal whitespace-nowrap [&>svg]:pointer-events-none [&>svg]:size-[13px]! [&>svg]:stroke-[1.35]",
  {
    variants: {
      variant: {
        default: "bg-(--ca-sunken) text-foreground",
        success: "bg-(--ca-up-tint) text-(--ca-up)",
        warning: "bg-(--ca-warn-tint) text-(--ca-warn)",
        destructive: "bg-(--ca-down-tint) text-(--ca-down)",
        ink: "bg-foreground text-background",
        outline: "border border-(--ca-line-strong) bg-card text-muted-foreground",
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
            {dot && (
              <i
                data-slot="badge-dot"
                className={cn(
                  "inline-block size-[8px] rounded-full bg-current",
                  variant === "ink" && "bg-(--ca-cerulean)"
                )}
              />
            )}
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
