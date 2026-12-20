"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { CheckIcon, MinusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Checkbox · Sage Botanica
 * 22×22px botanical squircle (`rounded-[8px]`) on soft `--sb-dew` wash with a `1.5px` `--sb-stem` edge;
 * checked or indeterminate fills solid herbal sage primary with crisp light ink and `.sb-press` feedback.
 */
function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "sb-press group/checkbox peer relative inline-grid size-[22px] shrink-0 cursor-pointer place-items-center rounded-[8px] border-[1.5px] border-(--sb-stem) bg-(--sb-dew)/65 text-primary-foreground shadow-none transition-[background-color,border-color,transform] duration-[180ms] ease-(--sb-ease) outline-none after:absolute after:-inset-x-[8px] after:-inset-y-[6px] hover:border-primary hover:bg-(--sb-leaf) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring aria-invalid:border-destructive aria-invalid:bg-(--sb-clay)/55 data-checked:border-primary data-checked:bg-primary data-indeterminate:border-primary data-indeterminate:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-45 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator data-slot="checkbox-indicator" className="grid place-items-center text-current">
        <CheckIcon className="size-[13px] group-data-indeterminate/checkbox:hidden" strokeWidth={2.4} />
        <MinusIcon className="hidden size-[13px] group-data-indeterminate/checkbox:block" strokeWidth={2.4} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
