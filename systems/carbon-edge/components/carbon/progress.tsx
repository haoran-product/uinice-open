"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"

import { cn } from "@/lib/utils"

/**
 * Progress · Carbon Edge
 * Measured IBM Carbon v11 Progress Bar: 8px razor-sharp 0px track (--ce-rule), flat IBM Blue (#0f62fe) fill bar, 8px vertical gap, 14px/18px label, and 12px mono tabular readout.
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
      className={cn("flex w-full flex-wrap items-center gap-x-2 gap-y-2", className)}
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
      className={cn("relative block h-2 w-full overflow-hidden rounded-none border-b border-(--ce-rule-subtle) bg-(--ce-rule)", className)}
      {...props}
    />
  )
}

function ProgressIndicator({ className, ...props }: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn(
        "block h-full rounded-none bg-(--ce-brand) transition-[width] duration-150 ease-ce data-indeterminate:w-2/5 data-indeterminate:opacity-45 motion-reduce:transition-none",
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
      className={cn("font-ce-sans text-[14px] leading-[18px] font-normal tracking-[0.16px] text-foreground", className)}
      {...props}
    />
  )
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={cn("ce-meta ce-num ml-auto font-ce-mono text-[12px] leading-[16px] tracking-[0.32px] tabular-nums text-(--ce-ink-secondary)", className)}
      {...props}
    />
  )
}

export { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue }
