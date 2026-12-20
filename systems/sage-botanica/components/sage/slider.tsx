"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn } from "@/lib/utils"

/**
 * Slider · Sage Botanica
 * Nested 10px tonal sage wash groove (`bg-(--sb-leaf) p-[2px]`), solid herbal sage range fill, and a 22×22px
 * (`rounded-[9px]`) botanical squircle thumb with a 2px primary border (zero drop shadow). Optional 12px uppercase
 * kicker label and 21px sage-wash value pill on top.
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
  /** Show the current (formatted) value above the track, right, in a 21px botanical pill. */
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
      className={cn("grid gap-[10px] data-horizontal:w-full data-vertical:h-full", className)}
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
          {label != null ? <SliderPrimitive.Label className="sb-kicker text-(--sb-mist)">{label}</SliderPrimitive.Label> : <span />}
          {showValue ? (
            <SliderPrimitive.Value className="inline-flex h-[21px] items-center rounded-[12px] bg-(--sb-leaf) px-[8px] font-sb-display text-[12px] leading-none font-semibold text-(--sb-brand-text) tabular-nums" />
          ) : null}
        </div>
      ) : null}
      <SliderPrimitive.Control className="relative flex h-[26px] w-full touch-none items-center select-none data-disabled:opacity-45 data-vertical:h-full data-vertical:min-h-[160px] data-vertical:w-[26px] data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow rounded-full bg-(--sb-leaf) p-[2px] select-none data-horizontal:h-[10px] data-horizontal:w-full data-vertical:h-full data-vertical:w-[10px]"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="rounded-full bg-primary select-none data-horizontal:h-full data-vertical:w-full"
          />
        </SliderPrimitive.Track>
        {values.map((_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            className="relative grid size-[22px] shrink-0 cursor-grab place-items-center rounded-[9px] border-2 border-primary bg-card shadow-none transition-[transform,background-color] duration-[160ms] ease-(--sb-ease) select-none before:size-[6px] before:rounded-[2px] before:bg-primary after:absolute after:-inset-[8px] hover:bg-(--sb-dew) active:scale-95 active:cursor-grabbing has-[:focus-visible]:outline-[1.5px] has-[:focus-visible]:outline-offset-[2px] has-[:focus-visible]:outline-ring data-dragging:scale-105 data-dragging:bg-(--sb-leaf) data-disabled:pointer-events-none motion-reduce:transition-none"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
