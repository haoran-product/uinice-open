"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn } from "@/lib/utils"

/**
 * Slider · Riso Press
 * A printer's gauge: a 2px ink rule with a tally scale printed under it, the filled run as a 4px drum-1 bar, and
 * an upright 10×23 ink slug as the handle (drum-2 plate 2px off register). Label = kicker, value = mono figure.
 * <Slider label="Density" showValue defaultValue={60} />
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
        <div data-slot="slider-header" className="flex items-baseline justify-between gap-[12px]">
          {label != null ? (
            <SliderPrimitive.Label className="dr-kicker">
              {label}
            </SliderPrimitive.Label>
          ) : (
            <span />
          )}
          {showValue ? (
            <SliderPrimitive.Value className="dr-num text-[26px] leading-none font-bold text-(--dr-brand-text)" />
          ) : null}
        </div>
      ) : null}
      <SliderPrimitive.Control className="relative flex h-(--dr-ctl-sm,30px) w-full touch-none items-center select-none data-disabled:opacity-40 data-vertical:h-full data-vertical:min-h-[160px] data-vertical:w-[30px] data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow bg-(--dr-rule) select-none data-horizontal:h-[2px] data-horizontal:w-full data-vertical:h-full data-vertical:w-[2px] after:absolute after:dr-tally data-horizontal:after:inset-x-0 data-horizontal:after:top-[6px] data-horizontal:after:h-[6px]"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="bg-primary select-none data-horizontal:-top-px data-horizontal:h-[4px] data-vertical:-left-px data-vertical:w-[4px]"
          />
        </SliderPrimitive.Track>
        {values.map((_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            className="relative block h-(--dr-ctl-h-xs) w-[10px] shrink-0 cursor-grab bg-foreground shadow-[2px_2px_0_0_var(--dr-ink-blue)] select-none after:absolute after:-inset-x-[10px] after:-inset-y-[4px] active:cursor-grabbing has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--dr-ink-blue) data-dragging:bg-primary data-disabled:pointer-events-none data-vertical:h-[10px] data-vertical:w-(--dr-ctl-h-xs)"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
