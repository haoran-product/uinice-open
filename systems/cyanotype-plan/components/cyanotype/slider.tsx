"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn } from "@/lib/utils"

/**
 * Slider · Cyanotype Plan
 * Cyanotype Plan precision drafting slider: 4px base rail (--hb-well-deep),
 * thicker 6px active primary range highlight, and 20px circular drafting knob with 1.5px primary border
 * and --hb-knob-lift shadow. Optional caption label + IBM Plex Mono tabular readout above.
 *   <Slider label="Budget" showValue defaultValue={2400} max={4000} step={100} format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} />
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
  /** Text shown above the track, left. Also names the slider for screen readers. */
  label?: React.ReactNode
  /** Show the current (formatted) value above the track, right, in tabular mono figures. */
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
      className={cn("grid gap-(--hb-gap-item) data-horizontal:w-full data-vertical:h-full", className)}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
    >
      {label != null || showValue ? (
        <div data-slot="slider-header" className="flex items-center justify-between gap-(--hb-gap-item)">
          {label != null ? <SliderPrimitive.Label className="hb-display text-[13px] leading-[18px] text-foreground">{label}</SliderPrimitive.Label> : <span />}
          {showValue ? (
            <SliderPrimitive.Value className="hb-pill hb-coord border-(--hb-hair) bg-(--hb-well) px-[8px] text-(--hb-brand-text)" />
          ) : null}
        </div>
      ) : null}
      <SliderPrimitive.Control className="relative flex h-[24px] w-full touch-none items-center select-none data-disabled:opacity-45 data-vertical:h-full data-vertical:min-h-[160px] data-vertical:w-[24px] data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow rounded-full bg-(--hb-well-deep) select-none data-horizontal:h-[4px] data-horizontal:w-full data-vertical:h-full data-vertical:w-[4px]"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="rounded-full bg-primary select-none data-horizontal:top-[-1px] data-horizontal:h-[6px] data-vertical:left-[-1px] data-vertical:w-[6px]"
          />
        </SliderPrimitive.Track>
        {values.map((_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            className="hb-indicator relative block size-[20px] shrink-0 cursor-grab rounded-full border-[1.5px] border-primary bg-card  transition-[transform,border-color] duration-(--hb-quick) ease-(--hb-ease) select-none after:absolute after:-inset-2 active:cursor-grabbing has-[:focus-visible]:outline-[1.5px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary data-dragging:scale-105 data-disabled:pointer-events-none motion-reduce:transition-none"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
