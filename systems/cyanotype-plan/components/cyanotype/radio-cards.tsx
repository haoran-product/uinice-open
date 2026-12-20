"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { cn } from "@/lib/utils"

/**
 * Radio · Cyanotype Plan
 * RadioGroupItem: 16px circular blueprint radio (1px --hb-rule border; checked = crisp 5px primary ring around card center).
 * RadioCardItem: 6px-radius .hb-node flow selector row with IBM Plex Mono trailing meta; active locks with full-perimeter
 * 1px primary border and soft cyan wash (.hb-selected — never a left accent bar).
 *   <RadioCards defaultValue="lifetime"><RadioCardItem value="lifetime" meta="$129">Lifetime</RadioCardItem>…</RadioCards>
 */
function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-group" className={cn("grid w-full gap-(--hb-gap-tight)", className)} {...props} />
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "peer relative inline-block size-[16px] shrink-0 cursor-pointer rounded-full border border-(--hb-rule) bg-card transition-[border-color,border-width] duration-140 ease-(--hb-ease) outline-none after:absolute after:-inset-x-2 after:-inset-y-1.5 hover:border-(--hb-dash) focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-primary aria-invalid:border-destructive data-checked:border-[5px] data-checked:border-primary data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function RadioCards({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-cards" className={cn("grid w-full gap-(--hb-gap-tight)", className)} {...props} />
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
        "hb-node flex min-h-(--hb-h-ctl) cursor-pointer items-center gap-(--hb-gap-tight) px-[14px] py-[12px] text-[14px] leading-[20px] select-none has-focus-visible:outline-[1.5px] has-focus-visible:outline-offset-[-1.5px] has-focus-visible:outline-primary has-data-checked:border-primary has-data-checked:bg-(--hb-select) has-data-checked:text-(--hb-select-ink) data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <RadioGroupItem value={value} disabled={disabled} className="after:hidden focus-visible:outline-none" />
      <span className="grid min-w-0 flex-1 gap-[2px]">
        <span className="truncate font-semibold">{children}</span>
        {description ? <span className="text-[12px] leading-[17px] text-muted-foreground">{description}</span> : null}
      </span>
      {meta != null ? (
        <span data-slot="radio-card-meta" className="ml-auto shrink-0 font-hb-mono text-[12px] font-semibold text-muted-foreground tabular-nums">
          {meta}
        </span>
      ) : null}
    </label>
  )
}

export { RadioGroup, RadioGroupItem, RadioCards, RadioCardItem }
