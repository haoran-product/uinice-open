"use client"

/**
 * CheckboxButtonGroup · Linen Echo
 * Multi-select 32px 8px-radius chip strip (.le-chip-row) and 12px hairline studio option cards
 * backed by Base UI CheckboxGroup; checked cards use a crisp near-black perimeter ring.
 */

import * as React from "react"
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"

import { Checkbox } from "@/components/linen/checkbox"
import { cn } from "@/lib/utils"

type Variant = "button" | "card"

const VariantCtx = React.createContext<Variant>("button")

function CheckboxButtonGroup({
  className,
  variant = "button",
  ...props
}: CheckboxGroupPrimitive.Props & { variant?: Variant }) {
  return (
    <VariantCtx.Provider value={variant}>
      <CheckboxGroupPrimitive
        data-slot="checkbox-button-group"
        data-variant={variant}
        className={cn(
          variant === "card"
            ? "grid grid-cols-1 gap-[10px] sm:grid-cols-2"
            : "flex flex-wrap items-center gap-[8px]",
          className
        )}
        {...props}
      />
    </VariantCtx.Provider>
  )
}

function CheckboxButton({
  className,
  value,
  icon,
  description,
  children,
  disabled,
}: {
  className?: string
  value: string
  icon?: React.ReactNode
  description?: React.ReactNode
  children: React.ReactNode
  disabled?: boolean
}) {
  const variant = React.useContext(VariantCtx)

  if (variant === "card") {
    return (
      <label
        data-slot="checkbox-button"
        className={cn(
          "le-press flex cursor-pointer items-start gap-[10px] rounded-[12px] border border-(--le-edge) bg-card p-[14px] font-le-sans transition-[background-color,border-color,box-shadow] duration-[75ms] hover:border-(--le-edge-strong) hover:bg-(--le-rail) has-data-checked:border-foreground has-data-checked:bg-(--le-wash)",
          disabled && "pointer-events-none opacity-40",
          className
        )}
      >
        <Checkbox value={value} disabled={disabled} className="mt-[2px]" />
        <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
          <span className="flex items-center gap-[6px] text-[14px] leading-[20px] font-medium text-foreground">
            {icon}
            {children}
          </span>
          {description && (
            <span className="text-[13px] leading-[18px] text-(--le-muted)">
              {description}
            </span>
          )}
        </span>
      </label>
    )
  }

  return (
    <label
      data-slot="checkbox-button"
      className={cn(
        "le-chip-row le-press cursor-pointer font-le-sans has-data-checked:border-foreground has-data-checked:bg-(--le-wash)",
        disabled && "pointer-events-none opacity-40",
        className
      )}
    >
      <Checkbox value={value} disabled={disabled} className="size-[15px] rounded-[4px]" />
      {icon}
      <span>{children}</span>
    </label>
  )
}

export { CheckboxButtonGroup, CheckboxButton }
