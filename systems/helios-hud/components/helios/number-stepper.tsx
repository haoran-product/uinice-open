"use client"

import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { MinusIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * NumberStepper · Helios HUD
 * Console precision dial: 34px (--hh-ctl, sm 26px) 1.5px framed housing with 1px-ruled square − / + actuator keys,
 * centered tabular Azeret Mono readout, and full primary gold perimeter frame lock on focus.
 * Usage: <NumberStepper aria-label="Buffer lanes" defaultValue={12} min={1} max={99} />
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
      <NumberFieldPrimitive.Group className="hh-field inline-flex h-(--hh-ctl) items-stretch rounded-none border-(length:--hh-frame) border-input bg-card transition-[border-color,box-shadow] duration-(--hh-hover) ease-hh group-data-[size=sm]/number-stepper:h-(--hh-ctl-sm) has-[input:focus-visible]:border-primary has-[input:focus-visible]:shadow-[inset_0_0_0_1px_var(--primary)] data-disabled:opacity-40">
        <NumberFieldPrimitive.Decrement
          aria-label="Decrease"
          className="hh-press grid h-full w-(--hh-ctl) cursor-pointer place-items-center rounded-none border-r-(length:--hh-hair) border-border bg-surface-2 text-muted-foreground outline-none group-data-[size=sm]/number-stepper:w-(--hh-ctl-sm) hover:bg-soft hover:text-(--hh-brand-text) focus-visible:bg-soft focus-visible:text-(--hh-brand-text) disabled:cursor-not-allowed disabled:opacity-40 data-disabled:cursor-not-allowed data-disabled:opacity-40"
        >
          <MinusIcon className="size-3.5" strokeWidth={2.5} />
        </NumberFieldPrimitive.Decrement>
        <NumberFieldPrimitive.Input
          aria-label={ariaLabel}
          className={cn(
            "h-full min-w-[48px] bg-transparent px-(--hh-gap-led) text-center font-hh-mono text-hh-body font-bold tracking-[0.04em] text-foreground tabular-nums outline-none [field-sizing:content] group-data-[size=sm]/number-stepper:min-w-[38px] group-data-[size=sm]/number-stepper:text-hh-ctl",
            inputClassName
          )}
        />
        <NumberFieldPrimitive.Increment
          aria-label="Increase"
          className="hh-press grid h-full w-(--hh-ctl) cursor-pointer place-items-center rounded-none border-l-(length:--hh-hair) border-border bg-surface-2 text-muted-foreground outline-none group-data-[size=sm]/number-stepper:w-(--hh-ctl-sm) hover:bg-soft hover:text-(--hh-brand-text) focus-visible:bg-soft focus-visible:text-(--hh-brand-text) disabled:cursor-not-allowed disabled:opacity-40 data-disabled:cursor-not-allowed data-disabled:opacity-40"
        >
          <PlusIcon className="size-3.5" strokeWidth={2.5} />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
}

export { NumberStepper }
