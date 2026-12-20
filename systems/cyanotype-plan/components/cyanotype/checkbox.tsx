"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { CheckIcon, MinusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Checkbox · Cyanotype Plan
 * Cyanotype Plan precision drafting checkbox: 16×16px square with 2px architectural radius (--hb-r-check),
 * 1px solid rule border (--hb-rule), dashed border when disabled, solid primary fill + --hb-knob-lift shadow on check,
 * and crisp 1.5px primary focus outline.
 *   <label className="flex items-center gap-[10px]"><Checkbox defaultChecked />Approve revision</label>
 */
function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "hb-press hb-tool group/checkbox peer relative inline-grid size-[16px] shrink-0 cursor-pointer place-items-center rounded-(--hb-r-check) p-0 text-primary-foreground outline-none transition-[background-color,border-color,box-shadow] duration-(--hb-quick) ease-(--hb-ease) after:absolute after:-inset-[8px] hover:border-primary hover:bg-(--hb-well) focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-primary aria-invalid:border-destructive data-checked:hb-action data-checked: data-indeterminate:hb-action data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:opacity-45",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator data-slot="checkbox-indicator" className="grid place-items-center">
        <CheckIcon className="size-[11px] group-data-indeterminate/checkbox:hidden" strokeWidth={2.75} />
        <MinusIcon className="hidden size-[11px] group-data-indeterminate/checkbox:block" strokeWidth={2.75} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
