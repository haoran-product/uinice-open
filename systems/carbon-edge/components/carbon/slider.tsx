"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn } from "@/lib/utils"

/**
 * Slider · Carbon Edge
 * Measured IBM Carbon v11 Slider: razor-thin 2px sharp track (--ce-rule-subtle), 2px solid foreground ink active bar, 14px solid ink circular thumb with 2px IBM Blue focus ring, and 12px/16px label + tabular mono value header.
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
  /** Show the current (formatted) value above the track, right, in tabular figures. */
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
      className={cn("grid gap-2 data-horizontal:w-full data-vertical:h-full", className)}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
    >
      {label != null || showValue ? (
        <div data-slot="slider-header" className="flex items-center justify-between gap-4">
          {label != null ? <SliderPrimitive.Label className="ce-label text-(--ce-ink-secondary)">{label}</SliderPrimitive.Label> : <span />}
          {showValue ? <SliderPrimitive.Value className="ce-meta ce-num text-foreground" /> : null}
        </div>
      ) : null}
      <SliderPrimitive.Control className="relative flex h-6 w-full touch-none items-center select-none data-disabled:opacity-40 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-6 data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow rounded-none bg-(--ce-rule-subtle) select-none data-horizontal:h-[2px] data-horizontal:w-full data-vertical:h-full data-vertical:w-[2px]"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="rounded-none bg-foreground select-none data-horizontal:h-full data-vertical:w-full"
          />
        </SliderPrimitive.Track>
        {values.map((_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            className="relative block size-3.5 shrink-0 cursor-grab rounded-full bg-foreground transition-transform duration-70 ease-ce select-none after:absolute after:-inset-2 hover:scale-120 active:cursor-grabbing has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--ce-focus) data-dragging:scale-125 data-dragging:bg-(--ce-brand) data-disabled:pointer-events-none motion-reduce:transition-none"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
