"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { cn } from "@/lib/utils"

/**
 * Radio · Carbon Edge
 * Measured IBM Carbon v11 Radio & Selectable Tile: 18px foreground-bordered circle whose checked state draws a centered solid ink dot; RadioCardItem renders a 0px .ce-tile-click row with 16px padding and a crisp 2px IBM Blue inset frame when selected.
 *   <RadioCards defaultValue="lifetime"><RadioCardItem value="lifetime" meta="$129">Lifetime</RadioCardItem>…</RadioCards>
 */
function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-group" className={cn("grid w-full gap-2", className)} {...props} />
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "ce-motion peer relative inline-grid size-[18px] shrink-0 cursor-pointer place-items-center rounded-full border border-foreground bg-transparent outline-none after:absolute after:-inset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ce-focus) aria-invalid:border-(--ce-danger) data-disabled:cursor-not-allowed data-disabled:opacity-40 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator className="size-2 rounded-full bg-foreground" />
    </RadioPrimitive.Root>
  )
}

function RadioCards({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-cards" className={cn("grid w-full gap-2", className)} {...props} />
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
        "ce-tile-click ce-motion flex cursor-pointer items-center gap-3 border border-(--ce-rule) p-4 text-[14px] leading-[18px] tracking-[0.16px] select-none has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-(--ce-focus) has-data-checked:border-(--ce-brand) has-data-checked:bg-(--ce-brand-tint) has-data-checked:shadow-[inset_0_0_0_1px_var(--ce-brand)] data-disabled:cursor-not-allowed data-disabled:opacity-45 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <RadioGroupItem value={value} disabled={disabled} className="after:hidden focus-visible:outline-0" />
      <span className="grid min-w-0 flex-1 gap-0.5">
        <span className="truncate font-semibold text-foreground">{children}</span>
        {description ? <span className="ce-label text-(--ce-ink-secondary)">{description}</span> : null}
      </span>
      {meta != null ? (
        <span data-slot="radio-card-meta" className="ce-meta ce-num ml-auto shrink-0 text-(--ce-ink-secondary)">
          {meta}
        </span>
      ) : null}
    </label>
  )
}

export { RadioGroup, RadioGroupItem, RadioCards, RadioCardItem }
