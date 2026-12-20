"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { cn } from "@/lib/utils"

/**
 * Radio · Citron Block
 * RadioGroup / RadioGroupItem: 16×16px black-bordered circle (8px vertical gap measured from the kit);
 * checked shows a solid black core inside a citron ring. RadioCards render 2px-bordered hard-shadowed blocks
 * (.cb-block .cb-sink) that flip to solid citron when selected.
 */
function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-group" className={cn("grid w-full gap-[8px]", className)} {...props} />
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "peer relative inline-grid size-[16px] shrink-0 cursor-pointer place-items-center rounded-full border-2 border-border bg-card transition-colors duration-(--cb-quick) outline-none after:absolute after:-inset-[8px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground aria-invalid:border-destructive data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator className="block size-[6px] rounded-full bg-black" />
    </RadioPrimitive.Root>
  )
}

function RadioCards({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-cards" className={cn("grid w-full gap-[12px]", className)} {...props} />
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
        "cb-block cb-sink flex cursor-pointer items-center gap-[12px] px-[16px] py-[14px] text-[14px] leading-[20px] select-none has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-foreground has-data-checked:bg-primary has-data-checked:text-primary-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50 [&:not(:has([data-checked])):hover]:bg-citron-tint",
        className
      )}
      {...props}
    >
      <RadioGroupItem value={value} disabled={disabled} className="after:hidden focus-visible:outline-none" />
      <span className="grid min-w-0 flex-1 gap-[2px]">
        <span className="truncate font-bold">{children}</span>
        {description ? <span className="text-[12px] leading-[16px] font-medium text-ink-dim in-has-data-checked:text-(--cb-on-citron-dim)">{description}</span> : null}
      </span>
      {meta != null ? (
        <span data-slot="radio-card-meta" className="cb-figure ml-auto shrink-0 font-cb-mono text-[13px] font-bold">
          {meta}
        </span>
      ) : null}
    </label>
  )
}

export { RadioGroup, RadioGroupItem, RadioCards, RadioCardItem }
