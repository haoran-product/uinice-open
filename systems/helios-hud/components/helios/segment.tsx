"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"

import { cn } from "@/lib/utils"

/**
 * Segment · Helios HUD
 * Telemetry channel selector (1M / 5M / 15M): cells butt together inside one 1.5px frame, split by 1px hair rules, no gaps.
 * Cells are 26px high (size="sm": 20px), uppercase Azeret Mono 11px; hover draws a 1.5px amber underline instead of a grey block.
 * The pressed cell inverts to solid primary fill with a 3px top rule and a square status dot. Arrow keys move between cells.
 *   <Segment defaultValue={["5m"]}><SegmentItem value="1m">1M</SegmentItem><SegmentItem value="5m">5M</SegmentItem></Segment>
 */
function Segment({ className, size = "default", ...props }: ToggleGroupPrimitive.Props & { size?: "sm" | "default" }) {
  return (
    <ToggleGroupPrimitive
      data-slot="segment"
      data-size={size}
      className={cn(
        "group/segment inline-flex w-fit max-w-full items-stretch divide-x divide-border overflow-x-auto rounded-none border-(length:--hh-frame) border-input bg-card [scrollbar-width:none]",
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
        "relative inline-flex h-(--hh-ctl-sm) flex-none cursor-pointer items-center gap-(--hh-gap-led) rounded-none px-(--hh-pad-chip) font-hh-mono text-hh-ctl font-semibold tracking-[0.06em] uppercase whitespace-nowrap text-muted-foreground outline-none",
        "transition-[color,background-color,box-shadow] duration-(--hh-hover) ease-hh hover:text-foreground hover:shadow-[inset_0_calc(var(--hh-frame)*-1)_0_0_var(--primary)]",
        "group-data-[size=sm]/segment:h-(--hh-ctl-xs) group-data-[size=sm]/segment:px-[calc(var(--hh-pad-chip)*0.7)] group-data-[size=sm]/segment:text-hh-label",
        "focus-visible:z-10 focus-visible:outline-(length:--hh-frame) focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-45",
        "data-pressed:bg-primary data-pressed:text-primary-foreground data-pressed:shadow-[inset_0_var(--hh-rail)_0_0_var(--hh-em-border)] data-pressed:before:size-(--hh-dot) data-pressed:before:flex-none data-pressed:before:bg-current data-pressed:before:content-['']",
        "[&_svg:not([class*='size-'])]:size-3",
        className
      )}
      {...props}
    />
  )
}

export { Segment, SegmentItem }
