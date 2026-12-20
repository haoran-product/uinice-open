import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Button · Sage Botanica
 * Measured from Sage Botanica: 46px default botanical bar with 10px corners and 18px horizontal padding (54px wide CTA bar at 8px radius for lg, 38px for sm, 30px for xs).
 * default = solid herbal sage CTA bar (.sb-cta) with zero shadow; secondary = tonal sage leaf wash (.sb-leaf-btn); scoop = right-arch botanical bay button; outline = 1px stem outline on misty card; ghost = quiet mist ink.
 * Icon buttons are 45px 15px-radius botanical squircles (.sb-squircle) and 30px 10px-radius mini squircles (.sb-squircle-mini) with 1.5px icon strokes.
 */
const buttonVariants = cva(
  "sb-press group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-[10px] rounded-[10px] border-0 text-[13px] leading-none font-medium tracking-[0.01em] whitespace-nowrap outline-none select-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-40 aria-invalid:outline-[1.5px] aria-invalid:outline-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[18px]",
  {
    variants: {
      variant: {
        default: "sb-cta",
        secondary: "sb-leaf-btn",
        scoop: "sb-scoop font-semibold",
        ghost: "bg-transparent text-(--sb-mist) hover:bg-(--sb-dew) hover:text-foreground aria-expanded:bg-(--sb-dew) aria-expanded:text-foreground",
        outline: "border border-(--sb-stem) bg-card text-foreground hover:bg-(--sb-leaf) hover:border-primary aria-expanded:bg-(--sb-leaf)",
        destructive: "bg-(--sb-danger-fill) text-white hover:opacity-90 focus-visible:outline-destructive",
        link: "h-auto! rounded-none bg-transparent px-0! font-semibold text-(--sb-brand-text) underline-offset-[5px] hover:underline",
      },
      size: {
        default: "h-[46px] px-[18px]",
        xs: "h-[30px] gap-[6px] rounded-[8px] px-[11px] text-[12px] [&_svg:not([class*='size-'])]:size-[14px]",
        sm: "h-[38px] gap-[8px] rounded-[10px] px-[14px] text-[13px] [&_svg:not([class*='size-'])]:size-[16px]",
        lg: "h-[54px] rounded-[8px] px-[22px] text-[14px] font-semibold",
        icon: "size-[45px] rounded-[15px] [&_svg:not([class*='size-'])]:size-[20px]",
        "icon-xs": "size-[30px] rounded-[10px] [&_svg:not([class*='size-'])]:size-[15px]",
        "icon-sm": "size-[38px] rounded-[12px] [&_svg:not([class*='size-'])]:size-[17px]",
        "icon-lg": "size-[54px] rounded-[15px] [&_svg:not([class*='size-'])]:size-[22px]",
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
