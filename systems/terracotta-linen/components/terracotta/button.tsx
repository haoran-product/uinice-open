import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Button · Terracotta Linen
 * Measured warm-linen app-panel buttons: flat zero-shadow controls with 0.5px translucent-ink hairlines,
 * 1.5-stroke icons, and double-ring focus offset.
 * default = matte terracotta clay (#c6613f) with white text (36px tall, 8px radius, 16px horizontal padding).
 * secondary = transparent paper with 0.5px 30%-ink hairline and warm stone hover. ink = solid warm charcoal action.
 * Icon sizes use 28/32/40px squares (20px icons) for balanced toolbar alignment.
 */
const buttonVariants = cva(
  "tl-press tl-focus group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-[8px] rounded-[8px] text-[14px] leading-[1.4] font-medium whitespace-nowrap outline-none select-none disabled:pointer-events-none disabled:opacity-45 aria-invalid:outline-2 aria-invalid:outline-offset-2 aria-invalid:outline-(--tl-danger-border) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]",
  {
    variants: {
      variant: {
        default: "tl-clay",
        secondary: "tl-hair-btn",
        ink: "tl-ink-btn",
        ghost:
          "border-[0.5px] border-transparent bg-transparent text-(--tl-ink-2) hover:bg-(--tl-stone) hover:text-foreground aria-expanded:bg-(--tl-stone) aria-expanded:text-foreground",
        outline:
          "border-[0.5px] border-(--tl-hair-strong) bg-card text-foreground hover:bg-(--tl-stone) aria-expanded:bg-(--tl-stone)",
        destructive:
          "border-[0.5px] border-transparent bg-(--tl-danger-fill) text-white hover:bg-(--tl-danger-hover)",
        link: "h-auto! rounded-none border-0 bg-transparent px-0! text-foreground underline decoration-[0.5px] underline-offset-[4px] hover:decoration-[1.5px]",
      },
      size: {
        default: "h-[36px] px-[16px]",
        xs: "h-[28px] gap-[6px] rounded-[6px] px-[10px] text-[12px] [&_svg:not([class*='size-'])]:size-[14px]",
        sm: "h-[32px] gap-[6px] rounded-[6px] px-[12px] text-[12px] font-semibold [&_svg:not([class*='size-'])]:size-[16px]",
        lg: "h-[44px] gap-[10px] rounded-[10px] px-[20px] text-[14px] [&_svg:not([class*='size-'])]:size-[18px]",
        icon: "size-[32px] rounded-[8px] px-0 [&_svg:not([class*='size-'])]:size-[20px]",
        "icon-xs": "size-[24px] rounded-[6px] px-0 [&_svg:not([class*='size-'])]:size-[14px]",
        "icon-sm": "size-[28px] rounded-[6px] px-0 [&_svg:not([class*='size-'])]:size-[18px]",
        "icon-lg": "size-[40px] rounded-[10px] px-0 [&_svg:not([class*='size-'])]:size-[20px]",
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
