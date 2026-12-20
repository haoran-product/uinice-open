"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"

import { cn } from "@/lib/utils"

/**
 * Segment · Citron Block
 * Neo-brutal segmented rail (.cb-frame on paper-alt): 44px outer height (38px sm), 2px black frame, 5px corners,
 * 4px inner gutter. The pressed option snaps to solid citron with a 2px black border and 2px hard shadow.
 */
function Segment({ className, size = "default", ...props }: ToggleGroupPrimitive.Props & { size?: "sm" | "default" }) {
  return (
    <ToggleGroupPrimitive
      data-slot="segment"
      data-size={size}
      className={cn("cb-frame group/segment inline-flex w-fit max-w-full items-center gap-[4px] overflow-x-auto bg-paper-alt p-[4px] [scrollbar-width:none]", className)}
      {...props}
    />
  )
}

function SegmentItem({ className, ...props }: TogglePrimitive.Props) {
  return (
    <TogglePrimitive
      data-slot="segment-item"
      className={cn(
        "inline-flex h-[34px] flex-none cursor-pointer items-center gap-[6px] rounded-(--cb-radius) border-2 border-transparent px-[12px] text-[13px] leading-[18px] font-bold whitespace-nowrap text-ink-dim transition-colors duration-(--cb-quick) ease-cb outline-none group-data-[size=sm]/segment:h-(--cb-h-xs) group-data-[size=sm]/segment:px-[10px] group-data-[size=sm]/segment:text-[12px] hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:opacity-45 data-pressed:border-border data-pressed:bg-primary data-pressed:text-primary-foreground data-pressed:shadow-cb-tight [&_svg]:stroke-[2] [&_svg:not([class*='size-'])]:size-[14px]",
        className
      )}
      {...props}
    />
  )
}

export { Segment, SegmentItem }
