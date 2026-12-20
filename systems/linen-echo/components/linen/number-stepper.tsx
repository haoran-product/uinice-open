"use client"

/**
 * NumberStepper · Linen Echo
 * 36px 10px-radius hairline-bordered numeric stepper with 28px 8px-radius wash-hover step
 * buttons and tabular Fragment Mono readout for studio tempo and gain adjustments.
 */

import * as React from "react"
import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { MinusIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function NumberStepper({
  className,
  "aria-label": ariaLabel = "Value",
  ...props
}: Omit<NumberFieldPrimitive.Root.Props, "aria-label"> & {
  "aria-label"?: string
}) {
  return (
    <NumberFieldPrimitive.Root
      data-slot="number-stepper"
      className={cn("inline-flex", className)}
      {...props}
    >
      <NumberFieldPrimitive.Group
        aria-label={ariaLabel}
        className="le-num-shell le-focus"
      >
        <NumberFieldPrimitive.Decrement className="le-num-btn le-press">
          <MinusIcon className="size-[14px]" />
        </NumberFieldPrimitive.Decrement>
        <NumberFieldPrimitive.Input className="le-num-readout" />
        <NumberFieldPrimitive.Increment className="le-num-btn le-press">
          <PlusIcon className="size-[14px]" />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
}

export { NumberStepper }
