"use client"

/**
 * RadioCards · Linen Echo
 * 18px circular studio radio control and 12px hairline choice cards; selected cards highlight via
 * full-perimeter near-black border and 4.3% wash fill with zero left accent bars.
 */

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { cn } from "@/lib/utils"

function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("grid gap-[8px]", className)}
      {...props}
    />
  )
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn("le-radio-dot le-focus le-press disabled:pointer-events-none disabled:opacity-40", className)}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="size-[6px] rounded-full bg-primary-foreground"
      />
    </RadioPrimitive.Root>
  )
}

function RadioCards({ className, ...props }: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-cards"
      className={cn("grid grid-cols-1 gap-[10px] sm:grid-cols-2", className)}
      {...props}
    />
  )
}

function RadioCardItem({
  className,
  children,
  meta,
  description,
  ...props
}: RadioPrimitive.Root.Props & {
  meta?: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-card-item"
      className={cn(
        "le-radio-card le-focus le-press group/rc disabled:pointer-events-none disabled:opacity-40",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-[10px]">
        <span className="text-[14px] leading-[20px] font-medium text-foreground">
          {children}
        </span>
        <span className="flex items-center gap-[8px]">
          {meta && (
            <span className="le-figure font-le-mono text-[12px] leading-[16px] text-(--le-muted)">
              {meta}
            </span>
          )}
          <span className="inline-flex size-[16px] items-center justify-center rounded-full border border-(--le-edge-strong) bg-card group-data-checked/rc:border-primary group-data-checked/rc:bg-primary">
            <RadioPrimitive.Indicator className="size-[6px] rounded-full bg-primary-foreground" />
          </span>
        </span>
      </div>
      {description && (
        <span className="text-[13px] leading-[18px] text-(--le-muted)">
          {description}
        </span>
      )}
    </RadioPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem, RadioCards, RadioCardItem }
