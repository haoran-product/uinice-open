"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { CheckIcon, MinusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Checkbox · Cerulean Air
 * 20px (or 18px sm) airy sky checkbox with 7px corners and 1px --ca-line-strong border;
 * hovers softly into --ca-sunken, fills solid cerulean with subtle Elevation/Soft depth when checked,
 * and shows a crisp 1.5px offset cerulean focus outline.
 */
function Checkbox({
  className,
  size = "default",
  ...props
}: CheckboxPrimitive.Root.Props & { size?: "sm" | "default" }) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      data-size={size}
      className={cn(
        "ca-press group/checkbox peer relative inline-grid shrink-0 cursor-pointer place-items-center rounded-[7px] border border-(--ca-line-strong) bg-card text-primary-foreground transition-[background-color,border-color,box-shadow] duration-150 ease-ca outline-none after:absolute after:-inset-[6px] hover:border-(--ca-cerulean)/65 hover:bg-(--ca-sunken) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring aria-invalid:border-destructive data-checked:border-primary data-checked:bg-primary data-checked:shadow-ca-soft data-indeterminate:border-primary data-indeterminate:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-45 motion-reduce:transition-none",
        size === "sm" ? "size-[18px] rounded-[6px]" : "size-[20px]",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator data-slot="checkbox-indicator" className="grid place-items-center text-current">
        <CheckIcon className="size-[12px] group-data-indeterminate/checkbox:hidden" strokeWidth={2.5} />
        <MinusIcon className="hidden size-[12px] group-data-indeterminate/checkbox:block" strokeWidth={2.5} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
