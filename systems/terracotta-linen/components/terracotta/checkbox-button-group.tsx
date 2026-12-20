"use client"

import * as React from "react"
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/terracotta/checkbox"

/**
 * CheckboxButtonGroup · Terracotta Linen
 * Multi-select controls built with 0.5px hairlines and zero shadow: variant="button" renders 36px 8px-radius paper
 * buttons with embedded 16px checkboxes; variant="card" renders 10px .tl-frame option tiles with 32px linen icon boxes.
 * Ticked items shift to soft terracotta wash and a 1px terracotta border.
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
          variant === "button" ? "flex flex-wrap gap-[8px]" : "grid grid-cols-[repeat(auto-fill,minmax(196px,1fr))] gap-[10px]",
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
    "border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-card transition-[background-color,border-color] duration-(--tl-quick) ease-(--tl-ease) select-none has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--tl-focus) has-data-checked:border has-data-checked:border-primary has-data-checked:bg-(--tl-wash) has-data-checked:text-foreground data-disabled:cursor-not-allowed data-disabled:opacity-45 motion-reduce:transition-none [&:not(:has([data-checked])):hover]:border-(--tl-hair-strong) [&:not(:has([data-checked])):hover]:bg-(--tl-linen)"
  const box = <Checkbox size="sm" value={value} disabled={disabled} className="after:hidden focus-visible:outline-none" />

  if (variant === "card") {
    return (
      <label
        data-slot="checkbox-button"
        data-variant="card"
        data-disabled={disabled || undefined}
        className={cn("relative grid cursor-pointer content-start gap-(--tl-gap-xs) rounded-[10px] p-[16px] text-(length:--tl-text-body) leading-(--tl-leading)", frame, className)}
        {...props}
      >
        <span className="flex items-start justify-between gap-[10px]">
          {icon ? (
            <span
              data-slot="checkbox-button-icon"
              className="mb-[4px] grid size-[32px] place-items-center rounded-[8px] border-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen) text-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]"
            >
              {icon}
            </span>
          ) : null}
          <span className={cn(!icon && "order-last ml-auto")}>{box}</span>
        </span>
        <span className="font-medium text-foreground">{children}</span>
        {description ? <span className="text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-3)">{description}</span> : null}
      </label>
    )
  }

  return (
    <label
      data-slot="checkbox-button"
      data-variant="button"
      data-disabled={disabled || undefined}
      className={cn(
        "inline-flex h-(--tl-h-lg) cursor-pointer items-center gap-[8px] rounded-[8px] px-(--tl-px-md) text-(length:--tl-text-body) leading-(--tl-leading) font-medium whitespace-nowrap [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px] [&>svg]:text-(--tl-ink-2) has-data-checked:[&>svg]:text-primary",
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
