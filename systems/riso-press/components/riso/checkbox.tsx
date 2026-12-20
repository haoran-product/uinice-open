"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { CheckIcon, MinusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Checkbox · Riso Press
 * A ballot square on a printed form: 16px, 2px ink frame, square-cut. Ticked = solid ink fill with the
 * drum-1 plate 2px off register and a knocked-out paper tick; hit area is padded out to 32px.
 * <Checkbox id="proof" defaultChecked /> <Label htmlFor="proof">Proof approved</Label>
 */
function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "group/checkbox peer relative inline-grid size-[16px] shrink-0 cursor-pointer place-items-center rounded-none border-2 border-(--dr-rule) bg-transparent text-background outline-none after:absolute after:-inset-[8px] hover:border-(--dr-ink-blue) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) aria-invalid:border-destructive data-checked:border-foreground data-checked:bg-foreground data-checked:shadow-[2px_2px_0_0_var(--primary)] data-indeterminate:border-foreground data-indeterminate:bg-foreground data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:opacity-40",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator data-slot="checkbox-indicator" className="grid place-items-center">
        <CheckIcon className="size-[12px] group-data-indeterminate/checkbox:hidden" strokeWidth={4} />
        <MinusIcon className="hidden size-[12px] group-data-indeterminate/checkbox:block" strokeWidth={4} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
