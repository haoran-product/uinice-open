"use client"

/**
 * Segment · Linen Echo
 * Measured 32px segmented studio track (4.3% black wash, 9px outer radius) housing 28px 7px-radius
 * crisp white active pills (.le-seg-pill) matching the workbench Tools / Examples toggle.
 */

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"

import { cn } from "@/lib/utils"

function Segment({
  className,
  size = "default",
  ...props
}: ToggleGroupPrimitive.Props & { size?: "sm" | "default" }) {
  return (
    <ToggleGroupPrimitive
      data-slot="segment"
      data-size={size}
      className={cn(
        "le-seg-track font-le-sans select-none",
        size === "sm" && "rounded-[8px] p-[2px]",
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
        "le-seg-pill le-focus cursor-pointer gap-[5px] whitespace-nowrap disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-[14px]",
        className
      )}
      {...props}
    />
  )
}

export { Segment, SegmentItem }
