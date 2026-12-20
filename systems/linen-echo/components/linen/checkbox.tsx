"use client"

/**
 * Checkbox · Linen Echo
 * 18x18px 6px-radius studio checkbox with 1px 10% black border on white canvas and near-black
 * (#0F0F10) checked fill with crisp white checkmark.
 */

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { CheckIcon, MinusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn("le-check-box le-focus le-press peer", className)}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="flex items-center justify-center text-current"
      >
        {props.indeterminate ? (
          <MinusIcon className="size-[12px] stroke-[2.5]" />
        ) : (
          <CheckIcon className="size-[12px] stroke-[2.5]" />
        )}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
