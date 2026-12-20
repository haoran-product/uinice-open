"use client"

/**
 * Progress · Linen Echo
 * 4px full-pill acoustic progress track (10% black rail) with solid near-black (#0F0F10) fill
 * and Fragment Mono tabular percentage readout matching the slider rail proportions.
 */

import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"

import { cn } from "@/lib/utils"

function Progress({
  className,
  value,
  label,
  valueLabel,
  children,
  ...props
}: ProgressPrimitive.Root.Props & {
  label?: React.ReactNode
  valueLabel?: React.ReactNode
}) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={value}
      className={cn("flex w-full flex-col gap-[8px] font-le-sans", className)}
      {...props}
    >
      {(label || valueLabel !== undefined) && (
        <div className="flex items-center justify-between gap-[8px] text-[13px] leading-[18px]">
          {label && <ProgressLabel>{label}</ProgressLabel>}
          {valueLabel !== undefined ? (
            <span className="le-figure font-le-mono text-[12px] leading-[16px] text-(--le-muted)">
              {valueLabel}
            </span>
          ) : (
            <ProgressValue />
          )}
        </div>
      )}
      {children ?? (
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      )}
    </ProgressPrimitive.Root>
  )
}

function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
  return (
    <ProgressPrimitive.Track
      data-slot="progress-track"
      className={cn("le-slider-track relative w-full overflow-hidden", className)}
      {...props}
    />
  )
}

function ProgressIndicator({ className, ...props }: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn("le-progress-fill", className)}
      {...props}
    />
  )
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      data-slot="progress-label"
      className={cn("font-medium text-foreground", className)}
      {...props}
    />
  )
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={cn("le-figure font-le-mono text-[12px] leading-[16px] text-(--le-muted)", className)}
      {...props}
    />
  )
}

export { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue }
