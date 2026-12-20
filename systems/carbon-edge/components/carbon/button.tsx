import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Button · Carbon Edge
 * 0px razor-sharp Carbon v11 button on the measured 24/32/40/48px scale (default 40px, 16px horizontal padding, 14px/18px Regular +0.16px tracking).
 * default = .ce-primary IBM Blue (#0f62fe) with double-line inset focus; secondary = .ce-secondary solid Carbon Gray 80 (#393939) with white ink; outline = .ce-tertiary 1px IBM Blue frame; ghost = .ce-ghost; destructive = .ce-danger Carbon Red 60.
 */
const buttonVariants = cva(
  "ce-motion group/button inline-flex shrink-0 cursor-pointer items-center justify-between gap-3 rounded-none border-0 text-[14px] leading-[18px] font-normal tracking-[0.16px] whitespace-nowrap outline-none select-none disabled:pointer-events-none disabled:opacity-40 aria-invalid:outline-2 aria-invalid:-outline-offset-2 aria-invalid:outline-(--ce-danger) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "ce-primary",
        secondary: "ce-secondary",
        ghost: "ce-ghost ce-focus aria-expanded:bg-(--ce-layer-hover)",
        outline: "ce-tertiary aria-expanded:bg-(--ce-brand-hover) aria-expanded:text-primary-foreground",
        destructive: "ce-danger",
        link: "ce-focus h-auto! justify-start gap-1 bg-transparent px-0! text-(--ce-brand-text) underline-offset-4 hover:underline",
      },
      size: {
        default: "h-(--ce-ctl-md) px-4",
        xs: "h-(--ce-ctl-xs) gap-2 px-3 text-[12px] leading-[16px] tracking-[0.32px] [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-(--ce-ctl-sm) gap-2 px-4 text-[14px] leading-[18px] [&_svg:not([class*='size-'])]:size-4",
        lg: "h-(--ce-ctl-lg) gap-4 px-4 text-[14px] leading-[18px]",
        icon: "size-(--ce-ctl-md) justify-center px-0",
        "icon-xs": "size-(--ce-ctl-xs) justify-center px-0 [&_svg:not([class*='size-'])]:size-3.5",
        "icon-sm": "size-(--ce-ctl-sm) justify-center px-0 [&_svg:not([class*='size-'])]:size-4",
        "icon-lg": "size-(--ce-ctl-lg) justify-center px-0",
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
