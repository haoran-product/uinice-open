"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn } from "@/lib/utils"

/**
 * Slider · Helios HUD
 * Linear telemetry gain fader: 8px-high (--hh-led-h) unlit LED track with segmented gold active indicator (.hh-led),
 * notched rectangular 1.5px-framed thumb (shadow-hh-md), and optional Azeret Mono header label + tabular readout.
 * Usage: <Slider label="PEAK BITRATE" showValue min={3000} max={8000} value={5200} />
 */
function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  label,
  showValue = false,
  ...props
}: SliderPrimitive.Root.Props & {
  label?: React.ReactNode
  showValue?: boolean
}) {
  const values = Array.isArray(value)
    ? value
    : typeof value === "number"
      ? [value]
      : Array.isArray(defaultValue)
        ? defaultValue
        : typeof defaultValue === "number"
          ? [defaultValue]
          : [min]

  return (
    <SliderPrimitive.Root
      className={cn("grid gap-(--hh-gap-led) data-horizontal:w-full data-vertical:h-full", className)}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
    >
      {label != null || showValue ? (
        <div data-slot="slider-header" className="flex items-center justify-between gap-(--hh-gap-chip)">
          {label != null ? (
            <SliderPrimitive.Label className="inline-flex items-center gap-(--hh-gap-led) font-hh-mono text-hh-label font-semibold tracking-[0.06em] uppercase text-muted-foreground before:size-(--hh-dot) before:bg-primary before:content-['']">
              {label}
            </SliderPrimitive.Label>
          ) : (
            <span />
          )}
          {showValue ? (
            <SliderPrimitive.Value className="font-hh-mono text-hh-ctl font-bold tracking-[0.04em] text-(--hh-brand-text) tabular-nums" />
          ) : null}
        </div>
      ) : null}
      <SliderPrimitive.Control className="relative flex h-(--hh-ctl-sm) w-full touch-none items-center select-none data-disabled:opacity-45 data-vertical:h-full data-vertical:min-h-[160px] data-vertical:w-(--hh-ctl-sm) data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="hh-led relative grow rounded-none border-(length:--hh-hair) border-border bg-surface-2 select-none [--hh-led-c:var(--hh-surface-3)] data-horizontal:h-(--hh-led-h) data-horizontal:w-full data-vertical:h-full data-vertical:w-(--hh-led-h)"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="hh-led rounded-none select-none [--hh-led-c:var(--primary)] data-horizontal:h-full data-vertical:w-full"
          />
        </SliderPrimitive.Track>
        {values.map((_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            className="relative block h-(--hh-ctl-xs) w-[12px] shrink-0 cursor-grab rounded-none border-(length:--hh-frame) border-primary bg-card shadow-hh-md transition-colors duration-(--hh-quick) ease-hh select-none after:absolute after:-inset-2 hover:bg-soft active:cursor-grabbing active:bg-primary has-[:focus-visible]:outline-(length:--hh-frame) has-[:focus-visible]:outline-dashed has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary data-dragging:bg-primary data-disabled:pointer-events-none motion-reduce:transition-none"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
