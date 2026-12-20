"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { cn } from "@/lib/utils"

/**
 * Radio · Cerulean Air
 * RadioGroupItem is a 20px full circle with 1px --ca-line-strong border and a 6px cerulean checked ring;
 * RadioCardItem renders a 20px rounded white card (16px padding) that washes into --ca-tint / --ca-tint-ink when selected.
 */
function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-group" className={cn("grid w-full gap-[10px]", className)} {...props} />
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "peer relative inline-block size-[20px] shrink-0 cursor-pointer rounded-full border border-(--ca-line-strong) bg-card transition-[border-color,box-shadow] duration-150 ease-ca outline-none after:absolute after:-inset-[6px] focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring aria-invalid:border-destructive data-checked:border-primary data-checked:shadow-[inset_0_0_0_5px_var(--primary)] data-disabled:cursor-not-allowed data-disabled:opacity-45 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function RadioCards({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-cards" className={cn("grid w-full gap-[10px]", className)} {...props} />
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
  value: RadioPrimitive.Root.Props["value"]
  children: React.ReactNode
  meta?: React.ReactNode
  description?: React.ReactNode
  disabled?: boolean
}) {
  return (
    <label
      data-slot="radio-card-item"
      data-disabled={disabled || undefined}
      className={cn(
        "flex cursor-pointer items-center gap-[12px] rounded-[20px] border border-border bg-card px-[18px] py-[16px] text-[14px] text-foreground transition-[background-color,border-color,color] duration-200 ease-ca select-none hover:border-(--ca-line-strong) has-focus-visible:outline-[1.5px] has-focus-visible:outline-offset-[2px] has-focus-visible:outline-ring has-data-checked:border-primary/45 has-data-checked:bg-(--ca-tint) has-data-checked:text-(--ca-tint-ink) data-disabled:cursor-not-allowed data-disabled:opacity-45 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      <RadioGroupItem value={value} disabled={disabled} className="after:hidden focus-visible:outline-none" />
      <span className="grid min-w-0 flex-1 gap-[2px]">
        <span className="truncate font-ca-display text-[15px] font-medium">{children}</span>
        {description ? <span className="text-[12px] leading-[1.35] text-muted-foreground">{description}</span> : null}
      </span>
      {meta != null ? (
        <span data-slot="radio-card-meta" className="ml-auto shrink-0 font-ca-display text-[15px] font-light text-foreground tabular-nums">
          {meta}
        </span>
      ) : null}
    </label>
  )
}

export { RadioGroup, RadioGroupItem, RadioCards, RadioCardItem }
