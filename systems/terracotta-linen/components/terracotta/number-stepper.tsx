"use client"

import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { MinusIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * NumberStepper · Terracotta Linen
 * 32px default (28px sm) segmented numeric stepper framed in a 0.5px 30%-ink hairline (8px radius, zero shadow),
 * with 0.5px vertical hairlines dividing the 1.5-stroke minus/plus cells from the JetBrains Mono tabular figure.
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
      <NumberFieldPrimitive.Group className="inline-flex h-(--tl-h-md) items-center overflow-hidden rounded-[8px] border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-card transition-[border-color] duration-(--tl-quick) ease-(--tl-ease) group-data-[size=sm]/number-stepper:h-(--tl-h-sm) group-data-[size=sm]/number-stepper:rounded-[6px] hover:border-(--tl-hair-strong) has-[input:focus-visible]:border-(--tl-hair-strong) has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-(--tl-focus) data-disabled:opacity-45">
        <NumberFieldPrimitive.Decrement
          aria-label="Decrease"
          className="grid h-full w-[32px] cursor-pointer place-items-center border-r-[0.5px] border-(--tl-hair) text-(--tl-ink-2) transition-colors outline-none group-data-[size=sm]/number-stepper:w-[28px] hover:bg-(--tl-stone) hover:text-foreground focus-visible:bg-(--tl-stone) disabled:cursor-not-allowed disabled:opacity-40 data-disabled:cursor-not-allowed data-disabled:opacity-40"
        >
          <MinusIcon className="size-[14px]" strokeWidth={1.5} />
        </NumberFieldPrimitive.Decrement>
        <NumberFieldPrimitive.Input
          aria-label={ariaLabel}
          className={cn(
            "h-full w-[44px] min-w-[44px] bg-transparent px-[6px] text-center font-tl-mono text-(length:--tl-text-body) leading-(--tl-leading) font-medium tabular-nums text-foreground outline-none [field-sizing:content] group-data-[size=sm]/number-stepper:text-(length:--tl-text-xs)",
            inputClassName
          )}
        />
        <NumberFieldPrimitive.Increment
          aria-label="Increase"
          className="grid h-full w-[32px] cursor-pointer place-items-center border-l-[0.5px] border-(--tl-hair) text-(--tl-ink-2) transition-colors outline-none group-data-[size=sm]/number-stepper:w-[28px] hover:bg-(--tl-stone) hover:text-foreground focus-visible:bg-(--tl-stone) disabled:cursor-not-allowed disabled:opacity-40 data-disabled:cursor-not-allowed data-disabled:opacity-40"
        >
          <PlusIcon className="size-[14px]" strokeWidth={1.5} />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
}

export { NumberStepper }
