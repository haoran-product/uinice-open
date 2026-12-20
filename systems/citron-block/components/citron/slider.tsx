"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn } from "@/lib/utils"

/**
 * Slider · Citron Block
 * 12px tall neo-brutal track measured from the kit: 2px solid black border, 5px corners, card background,
 * solid citron filled range with a 2px black divider, and a 20×20px black-outlined circular thumb with 2px hard shadow.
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
        <div data-slot="slider-header" className="flex items-center justify-between gap-[12px] text-[14px] leading-[20px]">
          {label != null ? <SliderPrimitive.Label className="font-bold text-foreground">{label}</SliderPrimitive.Label> : <span />}
          {showValue ? (
            <SliderPrimitive.Value className="cb-figure font-cb-mono text-[13px] font-bold text-foreground" />
          ) : null}
        </div>
      ) : null}
      <SliderPrimitive.Control className="relative flex h-[24px] w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-[160px] data-vertical:w-[24px] data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow overflow-hidden rounded-(--cb-radius) border-2 border-border bg-card select-none data-horizontal:h-[12px] data-horizontal:w-full data-vertical:h-full data-vertical:w-[12px]"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="bg-primary select-none data-horizontal:h-full data-horizontal:border-r-2 data-horizontal:border-border data-vertical:w-full data-vertical:border-t-2 data-vertical:border-border"
          />
        </SliderPrimitive.Track>
        {values.map((_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            className="relative block size-[20px] shrink-0 cursor-grab rounded-full border-2 border-border bg-card shadow-cb-tight transition-transform duration-(--cb-quick) select-none after:absolute after:-inset-[8px] hover:scale-105 active:cursor-grabbing has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-foreground data-dragging:bg-primary data-disabled:pointer-events-none motion-reduce:transition-none"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
