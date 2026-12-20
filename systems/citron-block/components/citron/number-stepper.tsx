"use client"

import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { MinusIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * NumberStepper · Citron Block
 * 40px (36px sm) segmented neo-brutal counter (.cb-block) divided by 2px solid black vertical bars,
 * matching the kit's ButtonGroup geometry. Tabular bold input between tactile minus/plus cells.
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
      <NumberFieldPrimitive.Group className="cb-block inline-flex h-(--cb-h) items-center overflow-hidden group-data-[size=sm]/number-stepper:h-(--cb-h-sm) has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-foreground data-disabled:opacity-50">
        <NumberFieldPrimitive.Decrement
          aria-label="Decrease"
          className="grid h-full w-(--cb-h) cursor-pointer place-items-center border-r-2 border-border bg-paper-alt text-foreground transition-colors outline-none group-data-[size=sm]/number-stepper:w-(--cb-h-sm) hover:bg-primary hover:text-primary-foreground focus-visible:bg-primary focus-visible:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40 data-disabled:cursor-not-allowed data-disabled:opacity-40"
        >
          <MinusIcon className="size-[16px]" strokeWidth={2.5} />
        </NumberFieldPrimitive.Decrement>
        <NumberFieldPrimitive.Input
          aria-label={ariaLabel}
          className={cn(
            "cb-figure h-full w-[48px] min-w-[48px] bg-card px-[8px] text-center text-[14px] leading-[20px] font-bold text-foreground outline-none [field-sizing:content]",
            inputClassName
          )}
        />
        <NumberFieldPrimitive.Increment
          aria-label="Increase"
          className="grid h-full w-(--cb-h) cursor-pointer place-items-center border-l-2 border-border bg-paper-alt text-foreground transition-colors outline-none group-data-[size=sm]/number-stepper:w-(--cb-h-sm) hover:bg-primary hover:text-primary-foreground focus-visible:bg-primary focus-visible:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40 data-disabled:cursor-not-allowed data-disabled:opacity-40"
        >
          <PlusIcon className="size-[16px]" strokeWidth={2.5} />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
}

export { NumberStepper }
