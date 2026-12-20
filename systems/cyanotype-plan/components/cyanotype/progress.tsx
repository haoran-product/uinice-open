"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"

import { cn } from "@/lib/utils"

/**
 * Progress · Cyanotype Plan
 * Blueprint 8px calibrated scale track (4px radius --hb-r-ctl, 1px hairline border over --hb-well with
 * subtle 20% drafting ruler ticks), primary channel fill, and  IBM Plex Mono .hb-coord readout.
 *   <Progress value={62} label="Storage" valueLabel="6.2 / 10 GB" />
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
      className={cn("flex w-full flex-wrap items-center gap-x-(--hb-gap-item) gap-y-(--hb-gap-tight)", className)}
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
        "hb-tray relative block h-[10px] w-full overflow-hidden rounded-(--hb-r-ctl) p-[1px] [background-image:repeating-linear-gradient(90deg,transparent_0,transparent_calc(20%-1px),var(--hb-hair)_calc(20%-1px),var(--hb-hair)_20%)]",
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
        "block h-full rounded-(--hb-r-check) bg-primary transition-[width] duration-(--hb-medium) ease-(--hb-ease) data-indeterminate:w-2/5 data-indeterminate:opacity-45 motion-reduce:transition-none",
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
      className={cn("hb-display text-[13px] leading-[18px] text-foreground", className)}
      {...props}
    />
  )
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={cn("hb-pill hb-coord ms-auto border-(--hb-hair) bg-(--hb-well) px-[8px] text-(--hb-brand-text)", className)}
      {...props}
    />
  )
}

export { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue }
