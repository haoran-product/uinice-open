"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"

import { cn } from "@/lib/utils"

/**
 * Progress · Cerulean Air
 * Measured directly from Cerulean Air's AI Insight confidence bar: 6px height, 3px radius (.ca-confidence-track) in --ca-well
 * with cerulean fill (or white fill over .ca-atmos when tone="atmos"), flanked by 12px muted label and pill tabular readout.
 */
function Progress({
  className,
  children,
  value,
  label,
  valueLabel,
  tone = "default",
  ...props
}: ProgressPrimitive.Root.Props & {
  label?: React.ReactNode
  valueLabel?: React.ReactNode | true
  tone?: "default" | "atmos" | "success"
}) {
  return (
    <ProgressPrimitive.Root
      value={value}
      data-slot="progress"
      data-tone={tone}
      className={cn("group/progress flex w-full flex-wrap items-center gap-x-[10px] gap-y-[7px]", className)}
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
        "ca-confidence-track relative block w-full group-data-[tone=atmos]/progress:bg-white/24",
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
        "block h-full rounded-[3px] bg-primary transition-[width] duration-300 ease-ca group-data-[tone=atmos]/progress:bg-white group-data-[tone=success]/progress:bg-(--ca-up) data-indeterminate:w-2/5 data-indeterminate:opacity-45 motion-reduce:transition-none",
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
      className={cn(
        "text-[12px] leading-[1.35] font-normal text-muted-foreground group-data-[tone=atmos]/progress:text-white/80",
        className
      )}
      {...props}
    />
  )
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={cn(
        "ml-auto rounded-full bg-(--ca-tint) px-[8px] py-[2px] font-ca-display text-[11px] leading-[1.35] font-medium text-(--ca-tint-ink) tabular-nums group-data-[tone=atmos]/progress:bg-white/18 group-data-[tone=atmos]/progress:text-white group-data-[tone=success]/progress:bg-(--ca-up-tint) group-data-[tone=success]/progress:text-(--ca-up)",
        className
      )}
      {...props}
    />
  )
}

export { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue }
