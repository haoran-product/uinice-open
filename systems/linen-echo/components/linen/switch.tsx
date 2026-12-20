"use client"

/**
 * Switch · Linen Echo
 * Measured 36x20px full-pill toggle track (#0F0F10 checked, 10% black unchecked) with a 2px
 * inset and 16x16px pure-white floating thumb with soft studio drop shadow.
 */

import * as React from "react"
import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import { cn } from "@/lib/utils"

function Switch({
  className,
  size = "default",
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "le-switch-rail le-focus group/switch",
        size === "sm" ? "h-[18px] w-[30px]" : "h-[20px] w-[36px]",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "le-switch-knob",
          size === "sm"
            ? "size-[14px] translate-x-0 data-checked:translate-x-[12px]"
            : "size-[16px] translate-x-0 data-checked:translate-x-[16px]"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
