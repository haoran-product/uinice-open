import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Button · Cerulean Air
 * Full-pill action control calibrated to Cerulean Air: 42px default height, 18px side padding, 8px icon gap, 14px regular label, 1.35px stroke icons.
 * default = cerulean sky pill (.ca-primary), secondary = 1px strong-border white capsule (.ca-capsule), ink = solid ocean-slate pill (.ca-ink).
 * icon = 44px circular chrome orb (.ca-orb); icon-sm = 32px 10px-rounded card-corner squircle (.ca-tile-btn).
 */
const buttonVariants = cva(
  "ca-press group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-[8px] rounded-full border border-transparent text-[14px] leading-none font-normal whitespace-nowrap outline-none select-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-40 aria-invalid:border-destructive aria-invalid:outline-[1.5px] aria-invalid:outline-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[16px]",
  {
    variants: {
      variant: {
        default: "ca-primary",
        secondary: "ca-capsule",
        ink: "ca-ink",
        ghost:
          "bg-transparent text-muted-foreground hover:bg-(--ca-sunken) hover:text-foreground aria-expanded:bg-(--ca-sunken) aria-expanded:text-foreground",
        outline:
          "border-(--ca-line-strong) bg-transparent text-foreground hover:bg-(--ca-capsule-hover) aria-expanded:bg-(--ca-capsule-hover)",
        destructive:
          "bg-(--ca-danger-fill) text-white hover:opacity-90 focus-visible:outline-destructive",
        link: "h-auto! rounded-none bg-transparent px-0! text-(--ca-tint-ink) underline decoration-1 underline-offset-[5px] hover:opacity-80",
      },
      size: {
        default: "h-[42px] px-[18px]",
        xs: "h-[28px] gap-[6px] px-[12px] text-[12px] [&_svg:not([class*='size-'])]:size-[13px]",
        sm: "h-[34px] gap-[8px] px-[14px] text-[13px] [&_svg:not([class*='size-'])]:size-[15px]",
        lg: "h-[48px] px-[24px] text-[15px] [&_svg:not([class*='size-'])]:size-[18px]",
        icon: "size-[44px] rounded-full border-border bg-card p-0 text-foreground hover:border-(--ca-line-strong) [&_svg:not([class*='size-'])]:size-[20px]",
        "icon-xs": "size-[28px] rounded-[8px] p-0 [&_svg:not([class*='size-'])]:size-[14px]",
        "icon-sm":
          "size-[32px] rounded-[10px] p-0 text-muted-foreground hover:bg-(--ca-sunken) hover:text-foreground [&_svg:not([class*='size-'])]:size-[18px]",
        "icon-lg":
          "size-[48px] rounded-full border-border bg-card p-0 text-foreground [&_svg:not([class*='size-'])]:size-[20px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
