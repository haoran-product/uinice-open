import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Button · Helve Foundry
 * Modern flat Swiss precision action control (2px micro-radius, zero drop shadows, 1.5px stroke icons)
 * with an unmistakable five-tier hierarchy:
 * 1. default (Primary): high-contrast solid carbon ink (.ha-btn-primary) with crisp white ink;
 *    accent (Focal Brand): solid cadmium cobalt-yellow (.ha-btn-cadmium) with AAA carbon ink (max 1 per viewport);
 * 2. secondary: subtle neutral stone fill + 1px hairline perimeter (.ha-btn-secondary), clearly lighter than Primary;
 * 3. outline: transparent/paper ground + crisp 1px neutral Swiss border (.ha-btn-outline);
 * 4. ghost: borderless typographic control (.ha-btn-ghost), revealing a quiet stone tint on hover;
 * 5. destructive: flat modern alert crimson (.ha-btn-destructive) with white text.
 * Sizes: xs 28px, sm 34px, default 40px, lg 46px; icon squares 28/34/36/46px.
 */
const buttonVariants = cva(
  "ha-press group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-[8px] rounded-(--ha-ctl-r) font-ha-sans text-[14px] leading-none font-medium tracking-[-0.01em] whitespace-nowrap outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-40 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[15px]",
  {
    variants: {
      variant: {
        default: "ha-btn-primary font-semibold",
        accent: "ha-btn-cadmium font-semibold",
        secondary: "ha-btn-secondary font-medium",
        outline: "ha-btn-outline font-medium",
        ghost: "ha-btn-ghost font-medium aria-expanded:bg-(--ha-tray) aria-expanded:text-foreground",
        destructive: "ha-btn-destructive font-semibold focus-visible:outline-destructive",
        link: "h-auto! rounded-none border-0 bg-transparent px-0! py-0! text-foreground underline decoration-(--ha-ink-line) underline-offset-[4px] hover:decoration-foreground",
      },
      size: {
        default: "h-(--ha-ctl-md) px-[16px]",
        xs: "h-(--ha-ctl-xs) gap-[5px] px-[10px] text-[12px] [&_svg:not([class*='size-'])]:size-[13px]",
        sm: "h-(--ha-ctl-sm) gap-[6px] px-[12px] text-[13px] [&_svg:not([class*='size-'])]:size-[14px]",
        lg: "h-(--ha-ctl-lg) gap-[8px] px-[22px] text-[15px] font-semibold [&_svg:not([class*='size-'])]:size-[17px]",
        icon: "size-(--ha-icon-orb) px-0",
        "icon-xs": "size-(--ha-ctl-xs) px-0 [&_svg:not([class*='size-'])]:size-[13px]",
        "icon-sm": "size-(--ha-ctl-sm) px-0 [&_svg:not([class*='size-'])]:size-[15px]",
        "icon-lg": "size-(--ha-ctl-lg) px-0 [&_svg:not([class*='size-'])]:size-[17px]",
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
