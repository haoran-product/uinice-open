"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { CheckIcon, MinusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Checkbox · Helve Foundry
 * Flat 17px Swiss specimen checkbox (.ha-checkbox): 2px micro-corner, 1px refined stone border (--ha-ink-line),
 * zero shadow; checked and indeterminate states fill flat cadmium yellow (--primary) with crisp carbon glyph.
 */
function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "ha-checkbox ha-focus group/checkbox peer relative inline-grid size-[17px] shrink-0 cursor-pointer place-items-center rounded-(--ha-ctl-r) border border-(--ha-ink-line) bg-card font-ha-mono text-primary-foreground transition-[background-color,border-color] duration-(--ha-quick) ease-(--ha-ease) outline-none hover:border-foreground hover:bg-(--ha-tray) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-invalid:border-destructive aria-invalid:bg-(--ha-err-bg) data-checked:border-transparent data-checked:bg-primary data-indeterminate:border-transparent data-indeterminate:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-40 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator data-slot="checkbox-indicator" className="grid size-full place-items-center text-current">
        <CheckIcon className="size-[11px] group-data-indeterminate/checkbox:hidden" strokeWidth={2.4} />
        <MinusIcon className="hidden size-[11px] group-data-indeterminate/checkbox:block" strokeWidth={2.4} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
