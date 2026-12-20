"use client"

import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { MinusIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * NumberStepper · Sage Botanica
 * 46px (sm 38px) 14px-radius stem-outlined botanical stepper with 30px 10px-radius squircle − / + pads
 * and 17px Outfit medium tabular quantity readout (matching Sage Botanica's cart item counter).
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
      <NumberFieldPrimitive.Group className="inline-flex h-[46px] items-center gap-[4px] rounded-[14px] border border-(--sb-stem) bg-card px-[6px] transition-colors duration-[180ms] ease-(--sb-ease) group-data-[size=sm]/number-stepper:h-[38px] has-[input:focus-visible]:border-primary has-[input:focus-visible]:outline-[1.5px] has-[input:focus-visible]:outline-offset-[2px] has-[input:focus-visible]:outline-ring data-disabled:opacity-45">
        <NumberFieldPrimitive.Decrement
          aria-label="Decrease"
          className="sb-press grid size-[32px] cursor-pointer place-items-center rounded-[10px] bg-(--sb-leaf) text-(--sb-brand-text) transition-colors outline-none group-data-[size=sm]/number-stepper:size-[26px] group-data-[size=sm]/number-stepper:rounded-[8px] hover:bg-(--sb-scoop) focus-visible:outline-[1.5px] focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-40 data-disabled:cursor-not-allowed data-disabled:opacity-40"
        >
          <MinusIcon className="size-[15px]" strokeWidth={2} />
        </NumberFieldPrimitive.Decrement>
        <NumberFieldPrimitive.Input
          aria-label={ariaLabel}
          className={cn(
            "h-full w-[44px] min-w-[44px] bg-transparent text-center font-sb-display text-[17px] font-medium text-foreground tabular-nums outline-none [field-sizing:content] group-data-[size=sm]/number-stepper:text-[14px]",
            inputClassName
          )}
        />
        <NumberFieldPrimitive.Increment
          aria-label="Increase"
          className="sb-press grid size-[32px] cursor-pointer place-items-center rounded-[10px] bg-primary text-primary-foreground transition-colors outline-none group-data-[size=sm]/number-stepper:size-[26px] group-data-[size=sm]/number-stepper:rounded-[8px] hover:bg-(--sb-brand-hover) focus-visible:outline-[1.5px] focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-40 data-disabled:cursor-not-allowed data-disabled:opacity-40"
        >
          <PlusIcon className="size-[15px]" strokeWidth={2} />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
}

export { NumberStepper }
