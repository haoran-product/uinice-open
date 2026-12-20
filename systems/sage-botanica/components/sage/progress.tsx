"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"

import { cn } from "@/lib/utils"

/**
 * Progress · Sage Botanica
 * Nested 10px botanical meter groove (`rounded-full bg-(--sb-leaf) p-[2px]`) filled with solid herbal sage primary,
 * paired with a 12px uppercase `.sb-kicker` on the left and a 21px (`rounded-[12px]`) sage-wash value pill on the right.
 */
function Progress({
  className,
  children,
  value,
  label,
  valueLabel,
  ...props
}: ProgressPrimitive.Root.Props & {
  label?: React.ReactNode
  /** Right-hand text. `true` shows the formatted percentage. */
  valueLabel?: React.ReactNode | true
}) {
  return (
    <ProgressPrimitive.Root
      value={value}
      data-slot="progress"
      className={cn("flex w-full flex-wrap items-center gap-x-[12px] gap-y-[9px]", className)}
      {...props}
    >
      {label != null && <ProgressLabel>{label}</ProgressLabel>}
      {valueLabel != null && valueLabel !== false && (
        <ProgressValue>{valueLabel === true ? undefined : () => valueLabel}</ProgressValue>
      )}
      {children}
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  )
}

function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
  return (
    <ProgressPrimitive.Track
      data-slot="progress-track"
      className={cn("relative block h-[10px] w-full overflow-hidden rounded-full bg-(--sb-leaf) p-[2px]", className)}
      {...props}
    />
  )
}

function ProgressIndicator({ className, ...props }: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn(
        "block h-full rounded-full bg-primary transition-[width] duration-[280ms] ease-(--sb-ease) data-indeterminate:w-2/5 data-indeterminate:opacity-45 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      data-slot="progress-label"
      className={cn("sb-kicker text-(--sb-mist)", className)}
      {...props}
    />
  )
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={cn(
        "ml-auto inline-flex h-[21px] items-center rounded-[12px] bg-(--sb-leaf) px-[8px] font-sb-display text-[12px] leading-none font-semibold text-(--sb-brand-text) tabular-nums",
        className
      )}
      {...props}
    />
  )
}

export { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue }
