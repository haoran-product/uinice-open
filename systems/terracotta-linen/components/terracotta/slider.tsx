"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn } from "@/lib/utils"

/**
 * Slider · Terracotta Linen
 * Measured data-viz slider: ultra-slim 3px stone track filled with matte terracotta clay, paired with
 * a 16px zero-shadow card thumb outlined in a 0.5px 40%-ink hairline. Header uses 12px semibold label + mono value.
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
      className={cn("grid gap-(--tl-gap-sm) data-horizontal:w-full data-vertical:h-full", className)}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
    >
      {label != null || showValue ? (
        <div data-slot="slider-header" className="flex items-center justify-between gap-(--tl-gap-md)">
          {label != null ? (
            <SliderPrimitive.Label className="tl-meta font-semibold text-foreground">
              {label}
            </SliderPrimitive.Label>
          ) : (
            <span />
          )}
          {showValue ? (
            <SliderPrimitive.Value className="tl-editorial-caption text-(length:--tl-text-xs) text-(--tl-ink-2)" />
          ) : null}
        </div>
      ) : null}
      <SliderPrimitive.Control className="relative flex h-[20px] w-full touch-none items-center select-none data-disabled:opacity-45 data-vertical:h-full data-vertical:min-h-[160px] data-vertical:w-[20px] data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="tl-folio-meter relative grow select-none data-horizontal:h-[3px] data-horizontal:w-full data-vertical:h-full data-vertical:w-[3px]"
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
            className="tl-focus tl-press relative block size-[16px] shrink-0 cursor-grab rounded-full border-(length:--tl-hair-w) border-(--tl-hair-strong) bg-card shadow-none transition-[border-color,scale] duration-(--tl-quick) ease-(--tl-ease) select-none after:absolute after:-inset-[8px] hover:border-primary hover:bg-(--tl-linen) active:cursor-grabbing data-dragging:scale-110 data-dragging:border-primary data-disabled:pointer-events-none motion-reduce:transition-none"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
