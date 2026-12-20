"use client"

/**
 * HoverCard · Linen Echo
 * 16px-radius floating narrator/exhibit preview panel elevated by the 6-layer shadow stack
 * (.le-float-glass) with 90% translucent white backdrop and 13px/18px Inter caption typography.
 */

import * as React from "react"
import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card"

import { cn } from "@/lib/utils"

function HoverCard(props: PreviewCardPrimitive.Root.Props) {
  return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />
}

function HoverCardTrigger({ className, ...props }: PreviewCardPrimitive.Trigger.Props) {
  return (
    <PreviewCardPrimitive.Trigger
      data-slot="hover-card-trigger"
      className={cn("le-focus inline-flex cursor-pointer items-center rounded-[8px]", className)}
      {...props}
    />
  )
}

function HoverCardContent({
  className,
  align = "center",
  side = "bottom",
  sideOffset = 8,
  ...props
}: PreviewCardPrimitive.Popup.Props & {
  align?: "start" | "center" | "end"
  side?: "top" | "bottom" | "left" | "right"
  sideOffset?: number
}) {
  return (
    <PreviewCardPrimitive.Portal>
      <PreviewCardPrimitive.Positioner side={side} align={align} sideOffset={sideOffset} className="z-50 outline-none">
        <PreviewCardPrimitive.Popup
          data-slot="hover-card-content"
          className={cn("le-hover-sheet", className)}
          {...props}
        />
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
