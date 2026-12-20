"use client"

import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { MinusIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * NumberStepper · Cyanotype Plan
 * Cyanotype Plan numeric stepper (.hb-field): 42px default (--hb-h-ctl) / 30px sm (--hb-h-sm),
 * 4px radius (--hb-r-ctl), recessed --hb-well step buttons separated by 0.5px hairlines, IBM Plex Mono tabular readout.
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
  const stepBtn =
    "hb-press grid h-full w-(--hb-h-ind) cursor-pointer place-items-center bg-(--hb-well)/65 text-(--hb-ink-dim) outline-none group-data-[size=sm]/number-stepper:w-(--hb-h-sm) hover:bg-(--hb-select) hover:text-primary focus-visible:bg-(--hb-select) focus-visible:text-(--hb-select-ink) disabled:cursor-not-allowed disabled:opacity-35 data-disabled:cursor-not-allowed data-disabled:opacity-35"

  return (
    <NumberFieldPrimitive.Root
      data-slot="number-stepper"
      data-size={size}
      className={cn("group/number-stepper inline-flex", className)}
      {...props}
    >
      <NumberFieldPrimitive.Group className="hb-field inline-flex h-(--hb-h-ctl) items-center overflow-hidden group-data-[size=sm]/number-stepper:h-(--hb-h-sm) data-disabled:opacity-45">
        <NumberFieldPrimitive.Decrement aria-label="Decrease" className={cn(stepBtn, "border-e-[0.5px] border-(--hb-hair)")}>
          <MinusIcon className="size-[14px]" strokeWidth={1.5} />
        </NumberFieldPrimitive.Decrement>
        <NumberFieldPrimitive.Input
          aria-label={ariaLabel}
          className={cn(
            "h-full w-[52px] min-w-[52px] border-e-[0.5px] border-(--hb-hair) bg-transparent px-[8px] text-center font-hb-mono text-[13px] font-semibold text-foreground tabular-nums outline-none [field-sizing:content] group-data-[size=sm]/number-stepper:w-[42px] group-data-[size=sm]/number-stepper:min-w-[42px] group-data-[size=sm]/number-stepper:text-[12px]",
            inputClassName
          )}
        />
        <NumberFieldPrimitive.Increment aria-label="Increase" className={stepBtn}>
          <PlusIcon className="size-[14px]" strokeWidth={1.5} />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
}

export { NumberStepper }
