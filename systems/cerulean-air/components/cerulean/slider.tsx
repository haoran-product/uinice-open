"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn } from "@/lib/utils"

/**
 * Slider · Cerulean Air
 * Cerulean Air 6px rounded-[3px] sunken confidence rail (--ca-well) with cerulean fill, a 20px white circular thumb
 * carrying Elevation/Soft lift and a soft sky-tint hover halo, plus an optional pill tabular value chip.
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
          {label != null ? <SliderPrimitive.Label className="text-[12px] text-muted-foreground">{label}</SliderPrimitive.Label> : <span />}
          {showValue ? (
            <SliderPrimitive.Value className="ca-pill-tag bg-(--ca-tint) font-ca-display text-[12px] font-medium text-(--ca-tint-ink) tabular-nums" />
          ) : null}
        </div>
      ) : null}
      <SliderPrimitive.Control className="relative flex h-[24px] w-full touch-none items-center select-none data-disabled:opacity-45 data-vertical:h-full data-vertical:min-h-[160px] data-vertical:w-[24px] data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="ca-confidence-track relative grow select-none data-horizontal:w-full data-vertical:h-full data-vertical:w-[6px]"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="rounded-[3px] bg-primary select-none data-horizontal:h-full data-vertical:w-full"
          />
        </SliderPrimitive.Track>
        {values.map((_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            className="relative block size-[20px] shrink-0 cursor-grab rounded-full border border-(--ca-line-strong) bg-card shadow-ca-soft ring-[4px] ring-transparent transition-[border-color,box-shadow,scale] duration-150 ease-ca select-none after:absolute after:-inset-[8px] hover:border-(--ca-cerulean) hover:ring-(--ca-tint) active:cursor-grabbing active:scale-105 has-[:focus-visible]:border-ring has-[:focus-visible]:outline-[1.5px] has-[:focus-visible]:outline-offset-[2px] has-[:focus-visible]:outline-ring data-dragging:border-ring data-dragging:ring-(--ca-tint) data-disabled:pointer-events-none motion-reduce:transition-none"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
