"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { CheckIcon, MinusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Checkbox · Carbon Edge
 * Measured IBM Carbon v11 16x16px razor-sharp 0px square checkbox (.ce-check-box): 1px foreground ink border when unchecked, solid foreground ink fill with inverse checkmark when checked or indeterminate, and 2px solid focus outline.
 * Wrap inside a label with 8px gap: <label className="flex items-center gap-2"><Checkbox defaultChecked />Email me weekly</label>
 */
function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "ce-check-box ce-motion group/checkbox peer relative inline-grid size-4 shrink-0 cursor-pointer place-items-center rounded-none border border-foreground bg-transparent text-background outline-none after:absolute after:-inset-2 hover:bg-(--ce-layer-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ce-focus) aria-invalid:border-(--ce-danger) data-checked:border-foreground data-checked:bg-foreground data-indeterminate:border-foreground data-indeterminate:bg-foreground data-disabled:cursor-not-allowed data-disabled:opacity-40 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator data-slot="checkbox-indicator" className="grid place-items-center text-current">
        <CheckIcon className="size-3 group-data-indeterminate/checkbox:hidden" strokeWidth={2.5} />
        <MinusIcon className="hidden size-3 group-data-indeterminate/checkbox:block" strokeWidth={2.5} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
