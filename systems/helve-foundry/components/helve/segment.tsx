"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"

import { cn } from "@/lib/utils"

/**
 * Segment · Helve Foundry
 * Flat 2px hairline segmented bar (.ha-index-bar) with calm 12px mono/sans cells; active cell flips to solid carbon ink.
 * Heights: default 28px, sm 24px; horizontal padding 12px / 10px.
 */
function Segment({ className, size = "default", ...props }: ToggleGroupPrimitive.Props & { size?: "sm" | "default" }) {
  return (
    <ToggleGroupPrimitive
      data-slot="segment"
      data-size={size}
      className={cn("ha-index-bar group/segment w-fit", className)}
      {...props}
    />
  )
}

function SegmentItem({ className, ...props }: TogglePrimitive.Props) {
  return (
    <TogglePrimitive
      data-slot="segment-item"
      className={cn(
        "inline-flex h-[28px] flex-none cursor-pointer items-center gap-[6px] rounded-(--ha-ctl-r) px-[12px] font-ha-mono text-[12px] leading-none font-medium whitespace-nowrap text-muted-foreground transition-colors duration-(--ha-quick) ease-ha outline-none group-data-[size=sm]/segment:h-[24px] group-data-[size=sm]/segment:px-[10px] hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-40 data-pressed:bg-foreground data-pressed:font-semibold data-pressed:text-background [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[13px]",
        className
      )}
      {...props}
    />
  )
}

export { Segment, SegmentItem }
