"use client"

import * as React from "react"
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/sage/checkbox"

/**
 * CheckboxButtonGroup · Sage Botanica
 * Multi-select drawn as 42px botanical chips or 14px leaf-cut cards (zero shadow).
 * Checked state shifts into sage wash (--sb-leaf) with primary stem border and 38px 12px-radius squircle icon tiles.
 */
type Variant = "button" | "card"
const VariantContext = React.createContext<Variant>("button")

function CheckboxButtonGroup({
  className,
  variant = "button",
  ...props
}: CheckboxGroupPrimitive.Props & { variant?: Variant }) {
  return (
    <VariantContext.Provider value={variant}>
      <CheckboxGroupPrimitive
        data-slot="checkbox-button-group"
        data-variant={variant}
        className={cn(
          "w-full",
          variant === "button" ? "flex flex-wrap gap-[10px]" : "grid grid-cols-[repeat(auto-fill,minmax(196px,1fr))] gap-[14px]",
          className
        )}
        {...props}
      />
    </VariantContext.Provider>
  )
}

function CheckboxButton({
  className,
  value,
  icon,
  description,
  disabled,
  children,
  ...props
}: Omit<React.ComponentProps<"label">, "children"> & {
  /** The value this button adds to the group's array. */
  value: string
  icon?: React.ReactNode
  /** Second line (card variant only). */
  description?: React.ReactNode
  disabled?: boolean
  children: React.ReactNode
}) {
  const variant = React.useContext(VariantContext)
  const frame =
    "border border-(--sb-vein) bg-card transition-[background-color,border-color] duration-[180ms] ease-(--sb-ease) select-none has-focus-visible:outline-[1.5px] has-focus-visible:outline-offset-[2px] has-focus-visible:outline-ring has-data-checked:border-primary has-data-checked:bg-(--sb-leaf) has-data-checked:text-(--sb-leaf-ink) data-disabled:cursor-not-allowed data-disabled:opacity-45 motion-reduce:transition-none [&:not(:has([data-checked])):hover]:border-(--sb-stem)"
  const box = <Checkbox value={value} disabled={disabled} className="after:hidden focus-visible:outline-none" />

  if (variant === "card") {
    return (
      <label
        data-slot="checkbox-button"
        data-variant="card"
        data-disabled={disabled || undefined}
        className={cn(
          "group/cb relative grid cursor-pointer content-start gap-[6px] rounded-[14px] rounded-bl-[28px] p-[16px] text-[14px]",
          frame,
          className
        )}
        {...props}
      >
        <span className="flex items-start justify-between gap-[10px]">
          {icon ? (
            <span
              data-slot="checkbox-button-icon"
              className="mb-[6px] grid size-[38px] place-items-center rounded-[12px] bg-(--sb-dew) text-(--sb-brand-text) group-has-data-checked/cb:bg-card [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[18px]"
            >
              {icon}
            </span>
          ) : null}
          <span className={cn(!icon && "order-last ml-auto")}>{box}</span>
        </span>
        <span className="font-semibold">{children}</span>
        {description ? <span className="text-[12px] leading-[18px] text-(--sb-mist)">{description}</span> : null}
      </label>
    )
  }

  return (
    <label
      data-slot="checkbox-button"
      data-variant="button"
      data-disabled={disabled || undefined}
      className={cn(
        "sb-press inline-flex h-[42px] cursor-pointer items-center gap-[10px] rounded-[12px] px-[14px] text-[13px] font-medium whitespace-nowrap [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px] [&>svg]:text-(--sb-mist) has-data-checked:[&>svg]:text-primary",
        frame,
        className
      )}
      {...props}
    >
      {box}
      {icon}
      {children}
    </label>
  )
}

export { CheckboxButtonGroup, CheckboxButton }
