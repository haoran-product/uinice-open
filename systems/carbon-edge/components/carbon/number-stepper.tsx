"use client"

import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { MinusIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * NumberStepper · Carbon Edge
 * Measured IBM Carbon v11 Number Input (.ce-field): 40px default / 32px sm bottom-bordered layer field with left-aligned tabular value and right-docked square − / + controls separated by a 1px vertical hairline.
 *   <NumberStepper aria-label="Quantity" defaultValue={12} min={1} max={99} />
 */
function NumberStepper({
  className,
  inputClassName,
  size = "default",
  "aria-label": ariaLabel = "Value",
  ...props
}: Omit<NumberFieldPrimitive.Root.Props, "aria-label"> & {
  size?: "sm" | "default"
  /** Accessible name for the input (no visible label inside the stepper). */
  "aria-label"?: string
  inputClassName?: string
}) {
  return (
    <NumberFieldPrimitive.Root
      data-slot="number-stepper"
      data-size={size}
      className={cn("group/number-stepper inline-flex", className)}
      {...props}
    >
      <NumberFieldPrimitive.Group className="ce-field inline-flex h-(--ce-ctl-md) items-center group-data-[size=sm]/number-stepper:h-(--ce-ctl-sm) data-disabled:opacity-45">
        <NumberFieldPrimitive.Input
          aria-label={ariaLabel}
          className={cn(
            "ce-num order-1 h-full w-16 min-w-14 bg-transparent pr-2 pl-4 text-left text-[14px] leading-[18px] font-normal tracking-[0.16px] text-foreground outline-none [field-sizing:content]",
            inputClassName
          )}
        />
        <NumberFieldPrimitive.Decrement
          aria-label="Decrease"
          className="ce-focus ce-motion order-2 grid h-full w-(--ce-ctl-md) cursor-pointer place-items-center rounded-none border-l border-(--ce-rule) text-foreground outline-none group-data-[size=sm]/number-stepper:w-(--ce-ctl-sm) hover:bg-(--ce-layer-hover) disabled:cursor-not-allowed disabled:opacity-35 data-disabled:cursor-not-allowed data-disabled:opacity-35"
        >
          <MinusIcon className="size-4 stroke-[1.5]" />
        </NumberFieldPrimitive.Decrement>
        <NumberFieldPrimitive.Increment
          aria-label="Increase"
          className="ce-focus ce-motion order-3 grid h-full w-(--ce-ctl-md) cursor-pointer place-items-center rounded-none border-l border-(--ce-rule) text-foreground outline-none group-data-[size=sm]/number-stepper:w-(--ce-ctl-sm) hover:bg-(--ce-layer-hover) disabled:cursor-not-allowed disabled:opacity-35 data-disabled:cursor-not-allowed data-disabled:opacity-35"
        >
          <PlusIcon className="size-4 stroke-[1.5]" />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
}

export { NumberStepper }
