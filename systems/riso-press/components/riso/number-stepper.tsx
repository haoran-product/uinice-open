"use client"

import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { MinusIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * NumberStepper · Riso Press
 * Mechanical press counter: square-cut 2px ink frame (38px default / 30px sm), 1px hairline-divided −/+ end slugs,
 * and a centered tabular mono figure (.dr-num). Focus shifts the frame to drum-1 with a 2px blue plate.
 * <NumberStepper aria-label="Copies" defaultValue={50} min={10} max={500} />
 */
function NumberStepper({
  className,
  inputClassName,
  size = "default",
  "aria-label": ariaLabel = "Value",
  ...props
}: Omit<NumberFieldPrimitive.Root.Props, "aria-label"> & {
  size?: "sm" | "default"
  /** Accessible name for the numeric field. */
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
      <NumberFieldPrimitive.Group className="inline-flex h-(--dr-ctl-h) items-center divide-x divide-foreground/40 rounded-none border-2 border-(--dr-rule) bg-card transition-[border-color,box-shadow] duration-(--dr-quick) ease-dr group-data-[size=sm]/number-stepper:h-(--dr-ctl-h-sm) has-[input:focus-visible]:border-primary has-[input:focus-visible]:shadow-[2px_2px_0_0_var(--dr-ink-blue)] data-disabled:opacity-40">
        <NumberFieldPrimitive.Decrement
          aria-label="Decrease"
          className="grid h-full w-(--dr-ctl-h) cursor-pointer place-items-center rounded-none text-foreground transition-colors outline-none group-data-[size=sm]/number-stepper:w-(--dr-ctl-h-sm) hover:bg-surface-2 focus-visible:bg-foreground focus-visible:text-background disabled:cursor-not-allowed disabled:opacity-40 data-disabled:cursor-not-allowed data-disabled:opacity-40"
        >
          <MinusIcon className="size-[13px]" strokeWidth={2.5} />
        </NumberFieldPrimitive.Decrement>
        <NumberFieldPrimitive.Input
          aria-label={ariaLabel}
          className={cn(
            "dr-num h-full w-[48px] min-w-[44px] bg-transparent px-[6px] text-center text-[13px] font-bold text-foreground outline-none [field-sizing:content] group-data-[size=sm]/number-stepper:text-[12px]",
            inputClassName
          )}
        />
        <NumberFieldPrimitive.Increment
          aria-label="Increase"
          className="grid h-full w-(--dr-ctl-h) cursor-pointer place-items-center rounded-none text-foreground transition-colors outline-none group-data-[size=sm]/number-stepper:w-(--dr-ctl-h-sm) hover:bg-surface-2 focus-visible:bg-foreground focus-visible:text-background disabled:cursor-not-allowed disabled:opacity-40 data-disabled:cursor-not-allowed data-disabled:opacity-40"
        >
          <PlusIcon className="size-[13px]" strokeWidth={2.5} />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
}

export { NumberStepper }
