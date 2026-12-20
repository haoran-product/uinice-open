"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"

import { cn } from "@/lib/utils"

/**
 * Segment · Riso Press
 * A printed tab row: one 2px ink frame split into cells by 1px 40% rules; the active cell is solid ink with paper type.
 * Cells are 11px mono +18% caps, 34px tall (sm 23px), padding 14px (sm 10px).
 * <Segment defaultValue={["week"]}><SegmentItem value="day">Day</SegmentItem><SegmentItem value="week">Week</SegmentItem></Segment>
 */
function Segment({ className, size = "default", ...props }: ToggleGroupPrimitive.Props & { size?: "sm" | "default" }) {
  return (
    <ToggleGroupPrimitive
      data-slot="segment"
      data-size={size}
      className={cn(
        "group/segment inline-flex w-fit divide-x divide-foreground/40 border-2 border-(--dr-rule)",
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
        "inline-flex h-(--dr-row-h) flex-none cursor-pointer items-center gap-[6px] px-[14px] font-dr-mono text-[11px] font-bold tracking-[0.18em] whitespace-nowrap text-muted-foreground uppercase outline-none group-data-[size=sm]/segment:h-(--dr-ctl-h-xs) group-data-[size=sm]/segment:px-[10px] group-data-[size=sm]/segment:text-[9px] hover:bg-surface-2 hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-(--dr-ink-blue) disabled:opacity-40 data-pressed:bg-foreground data-pressed:text-background [&_svg:not([class*='size-'])]:size-[12px]",
        className
      )}
      {...props}
    />
  )
}

export { Segment, SegmentItem }
