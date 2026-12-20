import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Button · Citron Block
 * Neo-brutal block button measured from the kit: 40px default height (36px sm, 44px lg, 30px xs), 5px radius,
 * 2px solid black border, and hard 4px 4px shadow that collapses as the button sinks 4px down-right on hover.
 * default = citron (.cb-action); secondary = white block (.cb-neutral); outline = reverse-pop block (.cb-pop);
 * destructive = coral block with black ink (.cb-danger); ghost/link stay frameless until interacted.
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-[8px] rounded-(--cb-radius) text-[14px] leading-[20px] font-bold whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:pointer-events-none disabled:opacity-45 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[2] [&_svg:not([class*='size-'])]:size-[16px]",
  {
    variants: {
      variant: {
        default: "cb-action",
        secondary: "cb-neutral",
        ghost: "border-2 border-transparent bg-transparent text-ink-dim hover:border-border hover:bg-citron-tint hover:text-foreground aria-expanded:border-border aria-expanded:bg-primary aria-expanded:text-primary-foreground",
        outline: "cb-pop bg-card text-foreground hover:bg-citron-tint aria-expanded:bg-primary aria-expanded:text-primary-foreground",
        destructive: "cb-danger",
        link: "h-auto! rounded-none border-b-2 border-foreground bg-transparent px-0! pb-[2px] text-foreground hover:bg-primary",
      },
      size: {
        default: "h-(--cb-h) px-[16px] py-[8px]",
        xs: "h-(--cb-h-xs) gap-[6px] px-[10px] text-[12px] leading-[16px] [&_svg:not([class*='size-'])]:size-[14px]",
        sm: "h-(--cb-h-sm) gap-[8px] px-[12px] py-[8px] text-[14px] leading-[20px]",
        lg: "h-(--cb-h-lg) px-[32px] py-[8px] text-[14px] leading-[20px]",
        icon: "size-(--cb-h) p-[8px] [&_svg:not([class*='size-'])]:size-[20px]",
        "icon-xs": "size-(--cb-h-xs) p-[4px] [&_svg:not([class*='size-'])]:size-[14px]",
        "icon-sm": "size-(--cb-h-sm) p-[6px] [&_svg:not([class*='size-'])]:size-[16px]",
        "icon-lg": "size-(--cb-h-lg) p-[10px] [&_svg:not([class*='size-'])]:size-[20px]",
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
