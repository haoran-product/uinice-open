import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Button · Helios HUD
 * Tactical command key: 11px bold uppercase label, 20px side padding, square corners, measured Relic heights.
 * default     = double-chamfered override trigger (.hh-primary, TL + BR 6px cuts); default size grows to 36px.
 * secondary   = single-chamfered console key (.hh-raised, 1.5px frame + BR cut, fills gold when pressed).
 * outline     = 1.5px wireframe key with four-corner reticle brackets (.hh-brackets) that locks gold with a soft tint on hover.
 * ghost       = bare mono trigger; hover draws a 1.5px gold underline instead of a grey fill.
 * destructive = crimson abort trigger with TR + BL cuts (.hh-cut-2) so it never reads as the primary.
 * link        = inline mono link with a gold underline.
 * Sizes: xs 20 · sm 26 · default 34 (36 on default variant) · lg 52 (hero CTA); icon-* are square at the same steps.
 * Focus draws a dashed inset outline, so the chamfer clip never hides it.
 * Usage: <Button variant="outline" size="sm">Arm sensor</Button>
 */
const buttonVariants = cva(
  "hh-press group/button relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-(--hh-gap-led) rounded-none border-0 font-hh-mono text-hh-ctl font-bold tracking-[0.06em] uppercase whitespace-nowrap outline-none select-none focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:-outline-offset-4 focus-visible:outline-current disabled:pointer-events-none disabled:opacity-40 aria-invalid:text-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      variant: {
        default: "hh-primary font-hh-display tracking-[0.08em] data-[size=default]:h-(--hh-ctl-md)",
        secondary: "hh-raised",
        ghost: "bg-transparent text-muted-foreground after:absolute after:inset-x-(--hh-gap-led) after:bottom-0 after:h-(--hh-frame) after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-150 hover:text-foreground hover:after:scale-x-100 aria-expanded:text-(--hh-brand-text) aria-expanded:after:scale-x-100",
        outline: "hh-brackets border-(length:--hh-frame) border-input bg-transparent text-foreground hover:border-primary hover:bg-soft/35 hover:text-(--hh-brand-text) aria-expanded:border-primary aria-expanded:bg-soft/45 aria-expanded:text-(--hh-brand-text)",
        destructive: "hh-cut-2 bg-(--hh-danger-fill) font-hh-display text-white [--hh-c:var(--hh-cut-sm)] hover:brightness-110",
        link: "h-auto! bg-transparent px-0! text-(--hh-brand-text) underline decoration-(--hh-brand) decoration-(length:--hh-frame) underline-offset-4 hover:decoration-2",
      },
      size: {
        default: "h-(--hh-ctl) px-(--hh-pad-ctl)",
        xs: "h-(--hh-ctl-xs) px-2 text-hh-micro [&_svg:not([class*='size-'])]:size-2.5",
        sm: "h-(--hh-ctl-sm) px-(--hh-pad-chip) text-hh-label [&_svg:not([class*='size-'])]:size-3",
        lg: "h-(--hh-ctl-lg) gap-(--hh-pad-chip) px-8 text-hh-body tracking-[0.1em]",
        icon: "size-(--hh-ctl) px-0",
        "icon-xs": "size-(--hh-ctl-xs) px-0 [&_svg:not([class*='size-'])]:size-2.5",
        "icon-sm": "size-(--hh-ctl-sm) px-0 [&_svg:not([class*='size-'])]:size-3",
        "icon-lg": "size-(--hh-ctl-lg) px-0 [&_svg:not([class*='size-'])]:size-5",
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
