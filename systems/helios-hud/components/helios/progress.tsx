"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"

import { cn } from "@/lib/utils"

/**
 * Progress · Helios HUD
 * LED-segmented telemetry meter: an 8px-high row of 36px cells with 6px gaps (.hh-led). Unlit cells show in the track colour, lit cells in amber.
 * There is no frame and no rounded bar; the cells themselves are the scale. Indeterminate lights the first two-fifths at half intensity.
 * Header row: uppercase Azeret Mono label on the left after a 7px square dot, tabular readout on the right; both sit above the cells.
 * Recolour the lit cells with className on ProgressIndicator, e.g. "[--hh-led-c:var(--destructive)]".
 * Usage: <Progress value={78} label="MEM BUFFER" valueLabel="12.4 / 16 GB" />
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
      className={cn("flex w-full flex-wrap items-baseline gap-x-(--hh-gap-chip) gap-y-(--hh-gap-led)", className)}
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
      className={cn("hh-led relative block h-(--hh-led-h) w-full basis-full overflow-hidden rounded-none [--hh-led-c:var(--hh-surface-3)]", className)}
      {...props}
    />
  )
}

function ProgressIndicator({ className, ...props }: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn(
        "hh-led block h-full rounded-none [--hh-led-c:var(--primary)] transition-[width] duration-(--hh-hover) ease-hh data-complete:[--hh-led-c:var(--hh-success)] data-indeterminate:w-2/5 data-indeterminate:opacity-50 motion-reduce:transition-none",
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
      className={cn("inline-flex items-center gap-(--hh-gap-led) font-hh-mono text-hh-label font-medium tracking-[0.06em] uppercase text-muted-foreground before:size-(--hh-dot) before:bg-primary before:content-['']", className)}
      {...props}
    />
  )
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={cn("ml-auto font-hh-mono text-hh-ctl font-semibold tracking-[0.04em] tabular-nums text-(--hh-brand-text)", className)}
      {...props}
    />
  )
}

export { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue }
