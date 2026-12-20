"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"

import { cn } from "@/lib/utils"

/**
 * Segment · Cerulean Air
 * Cerulean Air floating white capsule rail (.ca-nav-rail, 5px inner padding, 4px gap, 1px sky border) where the active option flips into a solid ocean-ink pill (bg-foreground text-background).
 * default height 40px pill items (32px for size="sm"). Built on Base UI ToggleGroup.
 */
function Segment({ className, size = "default", ...props }: ToggleGroupPrimitive.Props & { size?: "sm" | "default" }) {
  return (
    <ToggleGroupPrimitive
      data-slot="segment"
      data-size={size}
      className={cn("ca-nav-rail group/segment w-fit", className)}
      {...props}
    />
  )
}

function SegmentItem({ className, ...props }: TogglePrimitive.Props) {
  return (
    <TogglePrimitive
      data-slot="segment-item"
      className={cn(
        "ca-press inline-flex h-[38px] flex-none cursor-pointer items-center gap-[8px] rounded-full px-[16px] text-[14px] leading-none font-normal whitespace-nowrap text-muted-foreground outline-none group-data-[size=sm]/segment:h-[30px] group-data-[size=sm]/segment:px-[12px] group-data-[size=sm]/segment:text-[12px] hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring disabled:opacity-40 data-pressed:bg-foreground data-pressed:text-background [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[15px]",
        className
      )}
      {...props}
    />
  )
}

export { Segment, SegmentItem }
