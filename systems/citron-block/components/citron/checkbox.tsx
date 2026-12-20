"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { CheckIcon, MinusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Checkbox · Citron Block
 * Square-cut 16×16px neo-brutal box measured from the kit: 0px radius, 2px solid black border, white unchecked fill,
 * solid citron fill with black checkmark when checked or indeterminate, crisp 2px offset focus outline.
 */
function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "group/checkbox peer relative inline-grid size-[16px] shrink-0 cursor-pointer place-items-center rounded-none border-2 border-border bg-card text-primary-foreground transition-colors duration-(--cb-quick) outline-none after:absolute after:-inset-[8px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground aria-invalid:border-destructive aria-invalid:bg-(--cb-err-tint) data-checked:bg-primary data-indeterminate:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator data-slot="checkbox-indicator" className="grid place-items-center text-current">
        <CheckIcon className="size-[12px] group-data-indeterminate/checkbox:hidden" strokeWidth={3} />
        <MinusIcon className="hidden size-[12px] group-data-indeterminate/checkbox:block" strokeWidth={3} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
