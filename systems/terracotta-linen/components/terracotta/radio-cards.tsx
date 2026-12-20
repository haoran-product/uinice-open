"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { cn } from "@/lib/utils"

/**
 * Radio · Terracotta Linen
 * Measured warm-linen radio: 20×20px circle (16px sm) with a 0.5px 30%-ink hairline unchecked; checked upgrades to a
 * 1px terracotta rim framing a crisp 10px terracotta core. RadioCards arrange 10px-radius 0.5px-hairline paper rows
 * (zero shadow) that tint with soft terracotta wash and a 1px terracotta border when selected.
 */
function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-group" className={cn("grid w-full gap-[10px]", className)} {...props} />
}

function RadioGroupItem({
  className,
  size = "default",
  ...props
}: RadioPrimitive.Root.Props & { size?: "default" | "sm" }) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      data-size={size}
      className={cn(
        "tl-focus group/radio relative inline-grid size-[20px] shrink-0 cursor-pointer place-items-center rounded-full border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-card transition-[border-color] duration-(--tl-quick) ease-(--tl-ease) outline-none after:absolute after:-inset-x-[8px] after:-inset-y-[6px] hover:border-(--tl-hair-strong) aria-invalid:border-(--tl-danger-border) data-[size=sm]:size-[16px] data-checked:border data-checked:border-primary data-disabled:cursor-not-allowed data-disabled:opacity-45 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="block size-[10px] rounded-full bg-primary group-data-[size=sm]/radio:size-[8px]"
      />
    </RadioPrimitive.Root>
  )
}

function RadioCards({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-cards" className={cn("grid w-full gap-[8px]", className)} {...props} />
}

function RadioCardItem({
  className,
  children,
  value,
  meta,
  description,
  disabled,
  ...props
}: Omit<React.ComponentProps<"label">, "children"> & {
  /** The value this row selects. */
  value: RadioPrimitive.Root.Props["value"]
  /** Row label. */
  children: React.ReactNode
  /** Trailing tabular text, e.g. a price or count. */
  meta?: React.ReactNode
  /** Optional second line under the label. */
  description?: React.ReactNode
  disabled?: boolean
}) {
  return (
    <label
      data-slot="radio-card-item"
      data-disabled={disabled || undefined}
      className={cn(
        "flex cursor-pointer items-center gap-[12px] rounded-[10px] border-(length:--tl-hair-w) border-(--tl-hair) bg-card px-(--tl-px-lg) py-[12px] text-(length:--tl-text-body) leading-(--tl-leading) transition-[background-color,border-color] duration-(--tl-quick) ease-(--tl-ease) select-none has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--tl-focus) has-data-checked:border has-data-checked:border-primary has-data-checked:bg-(--tl-wash) has-data-checked:text-foreground data-disabled:cursor-not-allowed data-disabled:opacity-45 motion-reduce:transition-none [&:not(:has([data-checked])):hover]:border-(--tl-hair-strong) [&:not(:has([data-checked])):hover]:bg-(--tl-linen)",
        className
      )}
      {...props}
    >
      <RadioGroupItem value={value} disabled={disabled} className="after:hidden focus-visible:outline-none" />
      <span className="grid min-w-0 flex-1 gap-[2px]">
        <span className="truncate font-medium text-foreground">{children}</span>
        {description ? <span className="text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-3)">{description}</span> : null}
      </span>
      {meta != null ? (
        <span
          data-slot="radio-card-meta"
          className="ml-auto shrink-0 font-tl-mono text-(length:--tl-text-xs) leading-(--tl-leading) tabular-nums text-(--tl-ink-2)"
        >
          {meta}
        </span>
      ) : null}
    </label>
  )
}

export { RadioGroup, RadioGroupItem, RadioCards, RadioCardItem }
