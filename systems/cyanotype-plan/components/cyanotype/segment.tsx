"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"

import { cn } from "@/lib/utils"

/**
 * Segment · Cyanotype Plan
 * Recessed blueprint tray (.hb-tray, 4px radius, 1px hairline) holding crisp 30px drafting switches (23px sm).
 * Selected segment fills solid primary blueprint ink with AAA contrast. Single choice by default (Base UI ToggleGroup).
 *   <Segment defaultValue={["month"]}><SegmentItem value="week">Week</SegmentItem>…</Segment>
 */
function Segment({ className, size = "default", ...props }: ToggleGroupPrimitive.Props & { size?: "sm" | "default" }) {
  return (
    <ToggleGroupPrimitive
      data-slot="segment"
      data-size={size}
      className={cn("hb-tray group/segment w-fit", className)}
      {...props}
    />
  )
}

function SegmentItem({ className, ...props }: TogglePrimitive.Props) {
  return (
    <TogglePrimitive
      data-slot="segment-item"
      className={cn(
        "hb-press inline-flex h-(--hb-h-sm) flex-none cursor-pointer items-center gap-[6px] rounded-[3px] px-[12px] text-[12px] leading-[18px] font-semibold whitespace-nowrap text-muted-foreground outline-none group-data-[size=sm]/segment:h-(--hb-h-xs) group-data-[size=sm]/segment:px-[10px] group-data-[size=sm]/segment:text-[11px] hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-offset-[-1.5px] focus-visible:outline-primary disabled:opacity-50 data-pressed:bg-primary data-pressed:text-primary-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-3.5",
        className
      )}
      {...props}
    />
  )
}

export { Segment, SegmentItem }
