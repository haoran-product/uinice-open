"use client"

import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { MinusIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * NumberStepper · Helve Foundry
 * Square-cut 44px (sm 35px) 1px carbon-framed foundry counter crowned by a 1px hairline rule: --ha-tray −/+
 * actuator cells invert solid carbon on hover around a tabular IBM Plex Mono center readout.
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
    <NumberFieldPrimitive.Root data-slot="number-stepper" data-size={size} className={cn("group/number-stepper inline-flex", className)} {...props}>
      <NumberFieldPrimitive.Group className="ha-callout-plate inline-flex h-(--ha-ctl-md) items-center divide-x divide-(--ha-hair) rounded-(--ha-ctl-r) border border-(--ha-ink-line) bg-card shadow-none transition-colors duration-(--ha-quick) ease-ha group-data-[size=sm]/number-stepper:h-(--ha-ctl-sm) has-[input:focus-visible]:border-foreground has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-1 has-[input:focus-visible]:outline-primary data-disabled:opacity-40">
        <NumberFieldPrimitive.Decrement
          aria-label="Decrease"
          className="ha-focus ha-press grid h-full w-[38px] cursor-pointer place-items-center rounded-(--ha-ctl-r) bg-(--ha-tray) text-foreground transition-colors duration-(--ha-quick) ease-ha group-data-[size=sm]/number-stepper:w-[32px] hover:bg-(--ha-well) disabled:cursor-not-allowed disabled:opacity-35 data-disabled:cursor-not-allowed data-disabled:opacity-35"
        >
          <MinusIcon className="size-[15px]" strokeWidth={1.5} />
        </NumberFieldPrimitive.Decrement>
        <NumberFieldPrimitive.Input
          aria-label={ariaLabel}
          className={cn(
            "ha-num h-full w-[52px] min-w-[46px] bg-transparent text-center font-ha-mono text-[14px] font-semibold text-foreground outline-none [field-sizing:content] group-data-[size=sm]/number-stepper:text-[13px]",
            inputClassName
          )}
        />
        <NumberFieldPrimitive.Increment
          aria-label="Increase"
          className="ha-focus ha-press grid h-full w-[38px] cursor-pointer place-items-center rounded-(--ha-ctl-r) bg-(--ha-tray) text-foreground transition-colors duration-(--ha-quick) ease-ha group-data-[size=sm]/number-stepper:w-[32px] hover:bg-(--ha-well) disabled:cursor-not-allowed disabled:opacity-35 data-disabled:cursor-not-allowed data-disabled:opacity-35"
        >
          <PlusIcon className="size-[15px]" strokeWidth={1.5} />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
}

export { NumberStepper }
