"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn } from "@/lib/utils"

/**
 * Slider · Helve Foundry
 * 8px square-cut foundry gauge over .ha-ruler baseline ticks with solid carbon progress bar and 18px square
 * cadmium thumb framed in 1px carbon ink. Optional header pairs .ha-meta label with bracketed tabular readout.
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
      className={cn("grid gap-[8px] data-horizontal:w-full data-vertical:h-full", className)}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
    >
      {label != null || showValue ? (
        <div data-slot="slider-header" className="flex items-center justify-between gap-[12px]">
          {label != null ? <SliderPrimitive.Label className="ha-meta text-foreground">{label}</SliderPrimitive.Label> : <span />}
          {showValue ? <SliderPrimitive.Value className="ha-index ha-num text-[11px] font-semibold text-foreground" /> : null}
        </div>
      ) : null}
      <SliderPrimitive.Control className="relative flex h-[22px] w-full touch-none items-center select-none data-disabled:opacity-40 data-vertical:h-full data-vertical:min-h-[160px] data-vertical:w-[22px] data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="ha-ruler relative grow rounded-(--ha-ctl-r) border border-(--ha-hair) bg-(--ha-well) select-none data-horizontal:h-[8px] data-horizontal:w-full data-vertical:h-full data-vertical:w-[8px]"
        >
          <SliderPrimitive.Indicator data-slot="slider-range" className="rounded-(--ha-ctl-r) bg-foreground ha-tnum select-none data-horizontal:h-full data-vertical:w-full" />
        </SliderPrimitive.Track>
        {values.map((_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            className="relative grid size-[16px] shrink-0 cursor-grab place-items-center rounded-(--ha-ctl-r) border border-(--ha-ink-line) bg-card hover:border-foreground focus-visible:outline-primary transition-colors duration-(--ha-quick) ease-(--ha-ease) select-none before:size-[4px] before:bg-foreground after:absolute after:-inset-[8px] active:cursor-grabbing has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary data-dragging:bg-foreground data-dragging:before:bg-primary data-disabled:pointer-events-none motion-reduce:transition-none"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
