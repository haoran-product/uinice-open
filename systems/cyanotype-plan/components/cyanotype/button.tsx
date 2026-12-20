import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Button · Cyanotype Plan
 * Flat five-tier architectural blueprint control: 3px drafting radius (--hb-r-ctl), zero drop shadow,
 * 1.5px icon stroke, and crisp 1.5px cyan focus ring (--ring).
 * Heights: xs 24px · sm 30px · default 38px · lg 44px; icon-* sizes align on the same vertical rhythm.
 * Five distinct flat visual tiers:
 *   default     = .hb-action (Primary: crisp drafting-white on Prussian dark / Prussian blue on light)
 *   secondary   = .hb-tool (Secondary: restrained mid-Prussian solid fill + 1px soft hairline)
 *   outline     = .hb-outline (Outline: transparent surface + crisp 1px engineering rule border)
 *   ghost       = .hb-ghost (Ghost: borderless quiet hover surface for toolbars & inline actions)
 *   destructive = .hb-destructive (Destructive: restrained flat vermilion-brick warning fill)
 */
const buttonVariants = cva(
  "hb-press group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-(--hb-gap-tight) rounded-(--hb-r-ctl) font-hb-sans text-[13.5px] leading-none font-medium tracking-[-0.005em] whitespace-nowrap outline-none select-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-45 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[15px]",
  {
    variants: {
      variant: {
        default: "hb-action font-semibold",
        secondary: "hb-tool",
        outline: "hb-outline",
        ghost:
          "hb-ghost aria-expanded:bg-(--hb-select) aria-expanded:text-(--hb-select-ink)",
        destructive:
          "hb-destructive font-semibold focus-visible:outline-destructive",
        link: "h-auto! rounded-none border-0 border-b border-(--hb-rule) bg-transparent px-0! pb-[2px] text-(--hb-brand-text) hover:border-(--hb-brand)",
      },
      size: {
        default: "h-(--hb-h-ctl) px-[16px]",
        xs: "h-(--hb-h-xs) gap-[5px] px-[9px] font-hb-mono text-[11px] [&_svg:not([class*='size-'])]:size-[13px]",
        sm: "h-(--hb-h-sm) gap-[6px] px-[12px] text-[12.5px] [&_svg:not([class*='size-'])]:size-[14px]",
        lg: "h-(--hb-h-lg) px-[22px] text-[14.5px]",
        icon: "size-(--hb-h-ind) px-0",
        "icon-xs": "size-(--hb-h-xs) px-0 [&_svg:not([class*='size-'])]:size-[13px]",
        "icon-sm": "size-(--hb-h-sm) px-0 [&_svg:not([class*='size-'])]:size-[14px]",
        "icon-lg": "size-(--hb-h-ctl) px-0 [&_svg:not([class*='size-'])]:size-[17px]",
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
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
