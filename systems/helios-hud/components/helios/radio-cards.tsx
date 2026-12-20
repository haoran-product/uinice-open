"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { cn } from "@/lib/utils"

/**
 * Radio · Helios HUD
 * RadioGroup / RadioGroupItem: 12px diamond selector (square turned 45 degrees, 1.5px frame); checked fills it gold
 *   around a 2px card-coloured gap, like a lit target marker. Rows stack with the 6px LED gap.
 * RadioCards / RadioCardItem: 38px channel rows (diamond, label + mono meta line, trailing readout cell split by a 1px rule).
 *   The chosen row locks a full 1.5px gold perimeter frame and warm amber wash; no tinted ring or left bar.
 *   <RadioCards defaultValue="lifetime"><RadioCardItem value="lifetime" meta="$129">Lifetime</RadioCardItem>…</RadioCards>
 */
function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-group" className={cn("grid w-full gap-(--hh-gap-led)", className)} {...props} />
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "peer relative m-[2px] inline-block size-3 shrink-0 rotate-45 cursor-pointer rounded-none border-(length:--hh-frame) border-input bg-card transition-colors duration-100 ease-hh outline-none after:absolute after:-inset-2 focus-visible:outline-(length:--hh-frame) focus-visible:outline-offset-2 focus-visible:outline-dashed focus-visible:outline-ring aria-invalid:border-destructive data-checked:border-primary data-checked:bg-primary data-checked:shadow-[inset_0_0_0_2px_var(--card)] data-disabled:cursor-not-allowed data-disabled:opacity-40 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function RadioCards({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-cards" className={cn("grid w-full gap-(--hh-gap-led)", className)} {...props} />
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
        "group/rc relative flex min-h-(--hh-ctl-chip) cursor-pointer items-stretch gap-(--hh-gap-chip) border-(length:--hh-frame) border-border bg-card pl-(--hh-pad-chip) text-hh-body transition-[border-color,background-color,box-shadow] duration-100 ease-hh select-none hover:border-input has-focus-visible:outline-(length:--hh-frame) has-focus-visible:outline-offset-2 has-focus-visible:outline-dashed has-focus-visible:outline-ring has-data-checked:border-primary has-data-checked:bg-soft has-data-checked:shadow-[inset_0_0_0_1px_var(--primary)] data-disabled:cursor-not-allowed data-disabled:opacity-40 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <RadioGroupItem value={value} disabled={disabled} className="self-center after:hidden focus-visible:outline-none" />
      <span className="grid min-w-0 flex-1 content-center gap-1 py-2">
        <span className="truncate font-semibold uppercase tracking-[0.04em]">{children}</span>
        {description ? <span className="font-hh-mono text-hh-meta tracking-[0.06em] uppercase text-muted-foreground">{description}</span> : null}
      </span>
      {meta != null ? (
        <span data-slot="radio-card-meta" className="ml-auto flex shrink-0 items-center border-l border-border px-(--hh-pad-chip) font-hh-mono text-hh-ctl tabular-nums text-muted-foreground group-has-data-checked/rc:text-(--hh-brand-text)">
          {meta}
        </span>
      ) : null}
    </label>
  )
}

export { RadioGroup, RadioGroupItem, RadioCards, RadioCardItem }
