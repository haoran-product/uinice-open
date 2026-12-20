import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Button · Riso Press
 * A printed action slug: square-cut, 2px ink frame, 11px mono +18% caps. default = drum-1 ink with the
 * drum-2 plate 2px off register (.dr-ink); secondary = paper plate (.dr-plate); ghost/link print with no frame.
 * Heights 23 / 30 / 38 / 46, padding 10 / 12 / 18 / 20 px.
 * <Button>Print run</Button>  <Button variant="secondary" size="sm">Proof</Button>
 */
const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-[8px] rounded-none font-dr-mono text-[11px] leading-none font-bold tracking-[0.18em] whitespace-nowrap uppercase outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) disabled:pointer-events-none disabled:opacity-40 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[14px]",
  {
    variants: {
      variant: {
        default: "dr-ink",
        secondary: "dr-plate",
        ghost:
          "border-2 border-transparent text-muted-foreground hover:border-b-(--dr-rule) hover:text-foreground aria-expanded:border-b-primary aria-expanded:text-foreground",
        outline:
          "border-2 border-dashed border-(--dr-rule) text-foreground hover:border-solid hover:border-primary hover:text-(--dr-brand-text)",
        destructive:
          "border-2 border-(--dr-rule) bg-(--dr-danger-fill) text-primary-foreground shadow-[2px_2px_0_0_var(--dr-rule)] active:translate-[2px] active:shadow-none",
        link: "h-auto! border-b-2 border-current px-0! pb-[2px] text-(--dr-brand-text) hover:text-foreground",
      },
      size: {
        default: "h-(--dr-ctl-h) px-[18px]",
        xs: "h-(--dr-ctl-h-xs) gap-[4px] px-[10px] text-[9px] tracking-[0.12em] [&_svg:not([class*='size-'])]:size-[10px]",
        sm: "h-(--dr-ctl-h-sm) gap-[6px] px-[12px] text-[10px] [&_svg:not([class*='size-'])]:size-[12px]",
        lg: "h-(--dr-ctl-h-lg) px-[20px] text-[12px]",
        icon: "size-(--dr-ctl-h)",
        "icon-xs": "size-(--dr-ctl-h-xs) [&_svg:not([class*='size-'])]:size-[10px]",
        "icon-sm": "size-(--dr-ctl-h-sm) [&_svg:not([class*='size-'])]:size-[12px]",
        "icon-lg": "size-(--dr-ctl-h-lg) [&_svg:not([class*='size-'])]:size-[18px]",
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
