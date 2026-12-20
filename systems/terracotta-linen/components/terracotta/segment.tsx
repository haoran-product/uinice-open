"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"

import { cn } from "@/lib/utils"

/**
 * Segment · Terracotta Linen
 * 34px warm linen tray bounded by a 0.5px 15%-ink hairline (8px radius, 3px inset); selected option sits flat on a
 * crisp card chip with a 0.5px 30%-ink hairline and zero shadow (flat hairline elevation).
 */
function Segment({ className, size = "default", ...props }: ToggleGroupPrimitive.Props & { size?: "sm" | "default" }) {
  return (
    <ToggleGroupPrimitive
      data-slot="segment"
      data-size={size}
      className={cn(
        "tl-folio-well group/segment inline-flex w-fit max-w-full items-center gap-[2px] overflow-x-auto rounded-(--tl-r-ctrl) border-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen) p-[3px] [scrollbar-width:none]",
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
        "tl-focus tl-press inline-flex h-(--tl-h-sm) flex-none cursor-pointer items-center gap-(--tl-gap-xs) rounded-(--tl-r-tag) border-(length:--tl-hair-w) border-transparent px-(--tl-px-md) text-(length:--tl-text-sm) leading-(--tl-leading) font-medium whitespace-nowrap text-(--tl-ink-2) transition-[background-color,border-color,color] duration-(--tl-quick) ease-(--tl-ease) outline-none group-data-[size=sm]/segment:h-[26px] group-data-[size=sm]/segment:px-(--tl-pad-ctrl) group-data-[size=sm]/segment:text-(length:--tl-text-xs) hover:text-foreground disabled:opacity-45 data-pressed:border-(--tl-hair-mid) data-pressed:bg-card data-pressed:font-semibold data-pressed:text-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[14px]",
        className
      )}
      {...props}
    />
  )
}

export { Segment, SegmentItem }
