"use client"

import * as React from "react"
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/citron/checkbox"

/**
 * CheckboxButtonGroup · Citron Block
 * Multi-select neo-brutal blocks with square 16px checkboxes, 2px black borders, 5px corners and 4px sink shadows.
 * variant="button": 40px horizontal blocks; variant="card": 16px-padded option tiles with a framed 36px icon badge.
 * Checked items flip to solid citron with black ink.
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
          variant === "button" ? "flex flex-wrap gap-[10px]" : "grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-[12px]",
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
  const block =
    "cb-block cb-sink select-none has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-foreground has-data-checked:bg-primary has-data-checked:text-primary-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50 [&:not(:has([data-checked])):hover]:bg-citron-tint"
  const box = <Checkbox value={value} disabled={disabled} className="after:hidden focus-visible:outline-none" />

  if (variant === "card") {
    return (
      <label
        data-slot="checkbox-button"
        data-variant="card"
        data-disabled={disabled || undefined}
        className={cn("relative grid cursor-pointer content-start gap-[8px] p-[16px] text-[14px] leading-[20px]", block, className)}
        {...props}
      >
        <span className="flex items-start justify-between gap-[10px]">
          {icon ? (
            <span
              data-slot="checkbox-button-icon"
              className="cb-frame grid size-[36px] place-items-center bg-paper-alt text-foreground [&_svg]:stroke-[2] [&_svg:not([class*='size-'])]:size-[18px]"
            >
              {icon}
            </span>
          ) : null}
          <span className={cn(!icon && "order-last ml-auto")}>{box}</span>
        </span>
        <span className="font-bold">{children}</span>
        {description ? <span className="text-[12px] leading-[16px] font-medium text-ink-dim in-has-data-checked:text-(--cb-on-citron-dim)">{description}</span> : null}
      </label>
    )
  }

  return (
    <label
      data-slot="checkbox-button"
      data-variant="button"
      data-disabled={disabled || undefined}
      className={cn(
        "inline-flex h-(--cb-h) cursor-pointer items-center gap-[8px] px-[14px] text-[14px] leading-[20px] font-bold whitespace-nowrap [&_svg]:stroke-[2] [&_svg:not([class*='size-'])]:size-[16px]",
        block,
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
