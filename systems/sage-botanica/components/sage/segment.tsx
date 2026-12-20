"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"

import { cn } from "@/lib/utils"

/**
 * Segment · Sage Botanica
 * Tonal sage wash rail (14px corners, 4px inset) with 10px botanical pill options; the active option fills solid herbal sage
 * with crisp light ink and zero drop shadow. Single choice by default (Base UI ToggleGroup).
 */
function Segment({ className, size = "default", ...props }: ToggleGroupPrimitive.Props & { size?: "sm" | "default" }) {
  return (
    <ToggleGroupPrimitive
      data-slot="segment"
      data-size={size}
      className={cn(
        "group/segment inline-flex w-fit max-w-full items-center gap-[4px] overflow-x-auto rounded-[14px] bg-(--sb-leaf) p-[4px] [scrollbar-width:none]",
        className
      )}
      {...props}
    />
  )
}

function SegmentItem({ className, ...props }: TogglePrimitive.Props) {
  return (
    <TogglePrimitive
      data-slot="segment-item"
      className={cn(
        "sb-press inline-flex h-[34px] flex-none cursor-pointer items-center gap-[6px] rounded-[10px] px-[14px] text-[13px] leading-none font-medium whitespace-nowrap text-(--sb-mist) transition-[color,background-color] duration-[180ms] ease-(--sb-ease) outline-none group-data-[size=sm]/segment:h-[28px] group-data-[size=sm]/segment:rounded-[8px] group-data-[size=sm]/segment:px-[11px] group-data-[size=sm]/segment:text-[12px] hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring disabled:opacity-45 data-pressed:bg-primary data-pressed:font-semibold data-pressed:text-primary-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[15px]",
        className
      )}
      {...props}
    />
  )
}

export { Segment, SegmentItem }
