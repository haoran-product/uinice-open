"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { cn } from "@/lib/utils"

/**
 * Radio · Sage Botanica
 * RadioGroupItem: 20px stem-outlined botanical circle; checked pulls a 6px herbal sage ring around a crisp card center.
 * RadioCardItem: Sage Botanica-inspired 14px selectable card separated by 12px gaps; when chosen it fills sage wash (--sb-leaf)
 * with a right-edge parabolic scoop bay (.sb-scoop) holding the trailing price/meta figure.
 */
function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-group" className={cn("grid w-full gap-[12px]", className)} {...props} />
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "peer relative inline-block size-[20px] shrink-0 cursor-pointer rounded-full border-[1.5px] border-(--sb-stem) bg-card transition-[border-width,border-color] duration-[160ms] ease-(--sb-ease) outline-none after:absolute after:-inset-x-[8px] after:-inset-y-[6px] focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring aria-invalid:border-destructive data-checked:border-[6px] data-checked:border-primary data-disabled:cursor-not-allowed data-disabled:opacity-45 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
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
        "group/rc relative flex min-h-[58px] cursor-pointer items-center gap-[14px] overflow-hidden rounded-[14px] border border-(--sb-vein) bg-card pl-[16px] text-[14px] transition-[background-color,border-color] duration-[180ms] ease-(--sb-ease) select-none has-focus-visible:outline-[1.5px] has-focus-visible:outline-offset-[2px] has-focus-visible:outline-ring has-data-checked:border-primary has-data-checked:bg-(--sb-leaf) has-data-checked:text-(--sb-leaf-ink) data-disabled:cursor-not-allowed data-disabled:opacity-45 motion-reduce:transition-none [&:not(:has([data-checked])):hover]:border-(--sb-stem)",
        meta == null && "pr-[16px]",
        className
      )}
      {...props}
    >
      <RadioGroupItem value={value} disabled={disabled} className="after:hidden focus-visible:outline-none" />
      <span className="grid min-w-0 flex-1 gap-[3px] py-[12px]">
        <span className="truncate font-semibold">{children}</span>
        {description ? <span className="text-[12px] leading-[18px] text-(--sb-mist)">{description}</span> : null}
      </span>
      {meta != null ? (
        <span
          data-slot="radio-card-meta"
          className="ml-auto flex min-w-[78px] shrink-0 self-stretch items-center justify-center rounded-l-[82px] bg-(--sb-dew) pr-[16px] pl-[24px] font-sb-display text-[15px] font-semibold text-(--sb-brand-text) tabular-nums transition-colors duration-[180ms] ease-(--sb-ease) group-has-data-checked/rc:bg-(--sb-scoop)"
        >
          {meta}
        </span>
      ) : null}
    </label>
  )
}

export { RadioGroup, RadioGroupItem, RadioCards, RadioCardItem }
