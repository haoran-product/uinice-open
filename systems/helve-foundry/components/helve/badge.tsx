import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Badge · Helve Foundry
 * Flat 22px Swiss specimen tag (.ha-pill) in crisp 11.5px IBM Plex Mono with 2px precision corners,
 * 1px hairline border, and restrained typographic status tones — zero colored status dots and zero all-caps noise.
 */
const badgeVariants = cva(
  "ha-pill group/badge h-[22px] w-fit shrink-0 justify-center overflow-hidden px-[8px] [&>svg]:pointer-events-none [&>svg]:size-[12px]! [&>svg]:stroke-[1.5]",
  {
    variants: {
      variant: {
        default: "border-(--ha-hair) bg-(--ha-tray) text-foreground",
        success: "border-(--ha-hair) bg-card text-success",
        warning: "border-(--ha-hair) bg-card text-warning",
        destructive: "border-(--ha-hair) bg-card text-destructive",
        ink: "border-transparent bg-(--ha-wash) text-(--ha-wash-ink)",
        outline: "border-(--ha-ink-line) bg-transparent text-foreground",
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
