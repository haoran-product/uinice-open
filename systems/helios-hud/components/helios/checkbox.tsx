"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { CheckIcon, MinusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Checkbox · Helios HUD
 * Sharp 0px tactical interlock actuator: 20px (--hh-ctl-xs) 1.5px instrument frame on card surface with subtle
 * corner-tick bezel, filling solid tactical gold with an obsidian mark when armed, dashed primary focus outline,
 * and crimson fault state when aria-invalid.
 * Usage: <Checkbox aria-label="Enable strict CRC32" defaultChecked />
 */
function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "hh-press group/checkbox peer relative inline-grid size-(--hh-ctl-xs) shrink-0 cursor-pointer place-items-center rounded-none border-(length:--hh-frame) border-input bg-card text-primary-foreground outline-none transition-[border-color,background-color,box-shadow] duration-(--hh-quick) ease-hh",
        "after:absolute after:-inset-x-(--hh-gap-led) after:-inset-y-(--hh-gap-led)",
        "hover:border-primary hover:bg-soft/40 focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-offset-2 focus-visible:outline-primary",
        "aria-invalid:border-destructive aria-invalid:bg-(--hh-danger-soft)/40 aria-invalid:shadow-[inset_0_0_0_1px_var(--destructive)]",
        "data-checked:border-(--hh-em-border) data-checked:bg-primary data-checked:shadow-hh-md",
        "data-indeterminate:border-(--hh-em-border) data-indeterminate:bg-primary data-indeterminate:shadow-hh-md",
        "data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:opacity-40 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid size-full place-items-center text-current"
      >
        <CheckIcon className="size-3 group-data-indeterminate/checkbox:hidden" strokeWidth={3} />
        <MinusIcon className="hidden size-3 group-data-indeterminate/checkbox:block" strokeWidth={3} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
