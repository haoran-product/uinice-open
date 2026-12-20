"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { CheckIcon, MinusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Checkbox · Terracotta Linen
 * Measured warm-linen checkbox: 20×20px default (6px radius) or 16×16px small (4px radius) with a 0.5px 30%-ink
 * hairline and zero shadow. Checked and indeterminate fill solid terracotta clay with a 1.5-stroke white mark.
 */
function Checkbox({
  className,
  size = "default",
  ...props
}: CheckboxPrimitive.Root.Props & { size?: "default" | "sm" }) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      data-size={size}
      className={cn(
        "tl-focus tl-press group/checkbox peer relative inline-grid size-[20px] shrink-0 cursor-pointer place-items-center rounded-(--tl-r-tag) border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-card text-primary-foreground transition-[background-color,border-color] duration-(--tl-quick) ease-(--tl-ease) outline-none after:absolute after:-inset-x-[8px] after:-inset-y-[6px] hover:border-(--tl-hair-strong) hover:bg-(--tl-linen) aria-invalid:border-(--tl-danger-border) data-[size=sm]:size-[16px] data-[size=sm]:rounded-(--tl-r-xs) data-checked:border-primary data-checked:bg-primary data-indeterminate:border-primary data-indeterminate:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-45 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator data-slot="checkbox-indicator" className="grid place-items-center text-current">
        <CheckIcon className="size-[13px] group-data-[size=sm]/checkbox:size-[11px] group-data-indeterminate/checkbox:hidden" strokeWidth={2.2} />
        <MinusIcon className="hidden size-[13px] group-data-[size=sm]/checkbox:size-[11px] group-data-indeterminate/checkbox:block" strokeWidth={2.2} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
