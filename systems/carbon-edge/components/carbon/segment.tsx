"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"

import { cn } from "@/lib/utils"

/**
 * Segment · Carbon Edge
 * Measured IBM Carbon v11 Content Switcher (.ce-switcher): 0px sharp 1px inverse-ink frame (#161616 light / #f4f4f4 dark), 40px default / 32px sm height, 16px side padding; active option flips solid Carbon ink with inverse text.
 *   <Segment defaultValue={["month"]}><SegmentItem value="week">Week</SegmentItem>…</Segment>
 */
function Segment({ className, size = "default", ...props }: ToggleGroupPrimitive.Props & { size?: "sm" | "default" }) {
  return (
    <ToggleGroupPrimitive
      data-slot="segment"
      data-size={size}
      className={cn("ce-switcher group/segment w-fit divide-x divide-(--ce-rule-subtle)", className)}
      {...props}
    />
  )
}

function SegmentItem({ className, ...props }: TogglePrimitive.Props) {
  return (
    <TogglePrimitive
      data-slot="segment-item"
      className={cn(
        "ce-switcher-item ce-focus h-(--ce-ctl-md) flex-none cursor-pointer gap-2 px-4 text-[14px] leading-[18px] font-normal tracking-[0.16px] whitespace-nowrap outline-none group-data-[size=sm]/segment:h-(--ce-ctl-sm) group-data-[size=sm]/segment:px-4 disabled:opacity-40 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

export { Segment, SegmentItem }
