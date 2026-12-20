"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"

import { cn } from "@/lib/utils"

/**
 * Progress · Riso Press
 * Ink-tank tally meter: 12px .dr-tally tick trough framed in 2px soy ink, filled by a square-cut drum-1 bar,
 * with a 10px mono +18% label on the left and a tabular .dr-num readout on the right.
 * <Progress value={84} label="Carmine" valueLabel="84%" />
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
  valueLabel?: React.ReactNode | true
}) {
  return (
    <ProgressPrimitive.Root
      value={value}
      data-slot="progress"
      className={cn("flex w-full flex-wrap items-center gap-x-[8px] gap-y-[6px]", className)}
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
      className={cn("dr-tally relative block h-[12px] w-full overflow-hidden rounded-none border-2 border-(--dr-rule) bg-card", className)}
      {...props}
    />
  )
}

function ProgressIndicator({ className, ...props }: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn(
        "block h-full rounded-none bg-primary transition-[width] duration-(--dr-medium) ease-dr data-indeterminate:w-2/5 data-indeterminate:opacity-60 motion-reduce:transition-none",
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
      className={cn("font-dr-mono text-[10px] leading-none font-bold tracking-[0.18em] text-foreground uppercase", className)}
      {...props}
    />
  )
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={cn("dr-num ml-auto text-[11px] leading-none font-bold text-(--dr-brand-text)", className)}
      {...props}
    />
  )
}

export { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue }
