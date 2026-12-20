"use client"

import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { MinusIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * NumberStepper · Cerulean Air
 * 40px full-pill numeric capsule (sm 34px) with 1px --ca-line-strong border, Outfit Light tabular readout, and 1.35px circular decrement/increment caps.
 */
function NumberStepper({
  className,
  inputClassName,
  size = "default",
  "aria-label": ariaLabel = "Value",
  ...props
}: Omit<NumberFieldPrimitive.Root.Props, "aria-label"> & {
  size?: "sm" | "default"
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
      <NumberFieldPrimitive.Group className="inline-flex h-[40px] items-center rounded-full border border-(--ca-line-strong) bg-card p-[3px] transition-[border-color] duration-200 ease-ca group-data-[size=sm]/number-stepper:h-[34px] has-[input:focus-visible]:border-ring has-[input:focus-visible]:outline-[1.5px] has-[input:focus-visible]:outline-offset-[2px] has-[input:focus-visible]:outline-ring data-disabled:opacity-45">
        <NumberFieldPrimitive.Decrement
          aria-label="Decrease"
          className="grid size-[32px] cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors outline-none group-data-[size=sm]/number-stepper:size-[26px] hover:bg-(--ca-sunken) hover:text-foreground focus-visible:bg-(--ca-tint) disabled:cursor-not-allowed disabled:opacity-35 data-disabled:cursor-not-allowed data-disabled:opacity-35"
        >
          <MinusIcon className="size-[14px]" strokeWidth={1.5} />
        </NumberFieldPrimitive.Decrement>
        <NumberFieldPrimitive.Input
          aria-label={ariaLabel}
          className={cn(
            "h-full w-[44px] min-w-[44px] bg-transparent text-center font-ca-display text-[15px] font-normal text-foreground tabular-nums outline-none [field-sizing:content] group-data-[size=sm]/number-stepper:text-[13px]",
            inputClassName
          )}
        />
        <NumberFieldPrimitive.Increment
          aria-label="Increase"
          className="grid size-[32px] cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors outline-none group-data-[size=sm]/number-stepper:size-[26px] hover:bg-(--ca-sunken) hover:text-foreground focus-visible:bg-(--ca-tint) disabled:cursor-not-allowed disabled:opacity-35 data-disabled:cursor-not-allowed data-disabled:opacity-35"
        >
          <PlusIcon className="size-[14px]" strokeWidth={1.5} />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
}

export { NumberStepper }
