"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { cn } from "@/lib/utils"

/**
 * Radio · Helve Foundry
 * RadioGroupItem: 18px circular 1px ink ring; checked fills a 5px cadmium border around a carbon core.
 * RadioCards / RadioCardItem: flat 2px .ha-specimen slips (16px padding, 15px bold label, mono tabular meta).
 * Selected slip turns cadmium wash with a full 1px ink frame and 2px horizontal top cadmium rule — zero left bar.
 */
function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-group" className={cn("grid w-full gap-[10px]", className)} {...props} />
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "peer relative inline-block size-[18px] shrink-0 cursor-pointer rounded-full border border-(--ha-ink-line) bg-card transition-colors duration-(--ha-quick) ease-ha outline-none after:absolute after:-inset-x-[8px] after:-inset-y-[6px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-invalid:border-destructive data-checked:border-[5px] data-checked:border-primary data-checked:bg-foreground data-disabled:cursor-not-allowed data-disabled:opacity-40 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function RadioCards({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-cards" className={cn("flex w-full min-w-0 flex-col gap-[8px]", className)} {...props} />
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
        "ha-radio-slip flex w-full min-w-0 cursor-pointer items-center gap-[12px] rounded-(--ha-card-r) border border-(--ha-hair) bg-card px-[14px] py-[14px] font-ha-sans text-[14px] leading-none transition-colors duration-(--ha-quick) ease-(--ha-ease) select-none hover:border-(--ha-ink-line) has-data-checked:border-foreground has-data-checked:bg-(--ha-wash) has-data-checked:text-(--ha-wash-ink) has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary data-disabled:cursor-not-allowed data-disabled:opacity-40 sm:px-[16px]",
        className
      )}
      {...props}
    >
      <RadioGroupItem value={value} disabled={disabled} className="after:hidden focus-visible:outline-none" />
      <span className="flex min-w-0 flex-1 flex-col gap-[4px]">
        <span className="leading-[1.35] font-semibold tracking-[-0.01em] break-words">{children}</span>
        {description ? <span className="text-[13px] leading-[1.4] break-words text-muted-foreground">{description}</span> : null}
      </span>
      {meta != null ? (
        <span data-slot="radio-card-meta" className="ha-num ml-auto shrink-0 whitespace-nowrap font-ha-mono text-[12px] font-medium text-muted-foreground">
          {meta}
        </span>
      ) : null}
    </label>
  )
}

export { RadioGroup, RadioGroupItem, RadioCards, RadioCardItem }
