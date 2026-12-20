"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"

import { cn } from "@/lib/utils"

/**
 * Progress · Terracotta Linen
 * Measured 3px stone hairline track for data-viz rails, filled with solid matte terracotta clay.
 * Optional 12px semibold label on the left and JetBrains Mono tabular readout on the right.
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
      className={cn("tl-folio-progress flex w-full flex-wrap items-center gap-x-[10px] gap-y-(--tl-gap-sm) font-tl-sans", className)}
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
      className={cn(
        "tl-folio-meter relative block h-[3px] w-full overflow-hidden rounded-full border-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-stone)",
        className
      )}
      {...props}
    />
  )
}

function ProgressIndicator({ className, ...props }: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn(
        "tl-clay block h-full rounded-full border-0 transition-[width] duration-300 ease-(--tl-ease) data-indeterminate:w-2/5 data-indeterminate:opacity-45 motion-reduce:transition-none",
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
      className={cn("tl-meta text-(length:--tl-text-xs) font-semibold text-foreground", className)}
      {...props}
    />
  )
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={cn("tl-editorial-caption ml-auto text-(length:--tl-text-xs) text-(--tl-ink-3)", className)}
      {...props}
    />
  )
}

export { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue }
