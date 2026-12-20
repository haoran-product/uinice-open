"use client"

import * as React from "react"
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/helios/checkbox"

/**
 * CheckboxButtonGroup · Helios HUD
 * Multi-select tactical channel chips or bracketed instrument tiles.
 * button = 38px (--hh-ctl-chip) 1.5px framed mono uppercase chips; checked locks full gold perimeter frame + soft wash.
 * card   = 20px-padded (.hh-brackets) selectable instrument bays with square .hh-icon-chip emblem and mono description.
 * Usage: <CheckboxButtonGroup aria-label="Channels" defaultValue={["ring0"]}><CheckboxButton value="ring0">RING-0</CheckboxButton></CheckboxButtonGroup>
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
          variant === "button"
            ? "flex flex-wrap gap-(--hh-gap-chip)"
            : "grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-(--hh-gap-chip)",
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
  value: string
  icon?: React.ReactNode
  description?: React.ReactNode
  disabled?: boolean
  children: React.ReactNode
}) {
  const variant = React.useContext(VariantContext)
  const frame =
    "hh-press rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-card text-card-foreground transition-[border-color,background-color,box-shadow] duration-(--hh-quick) ease-hh select-none has-focus-visible:outline-(length:--hh-frame) has-focus-visible:outline-dashed has-focus-visible:outline-primary has-data-checked:border-primary has-data-checked:bg-soft has-data-checked:text-soft-foreground has-data-checked:shadow-[inset_0_0_0_1px_var(--primary)] data-disabled:cursor-not-allowed data-disabled:opacity-40 motion-reduce:transition-none [&:not(:has([data-checked])):hover]:border-input [&:not(:has([data-checked])):hover]:bg-surface-2"
  const box = <Checkbox value={value} disabled={disabled} className="after:hidden focus-visible:outline-none" />

  if (variant === "card") {
    return (
      <label
        data-slot="checkbox-button"
        data-variant="card"
        data-disabled={disabled || undefined}
        className={cn(
          "hh-brackets relative grid cursor-pointer content-start gap-(--hh-gap-led) p-(--hh-pad-tile) font-hh-sans text-hh-body",
          frame,
          className
        )}
        {...props}
      >
        <span className="flex items-start justify-between gap-(--hh-gap-led)">
          {icon ? (
            <span
              data-slot="checkbox-button-icon"
              className="hh-icon-chip mb-1 size-(--hh-ctl) [&_svg:not([class*='size-'])]:size-4"
            >
              {icon}
            </span>
          ) : null}
          <span className={cn(!icon && "order-last ml-auto")}>{box}</span>
        </span>
        <span className="font-hh-display text-hh-body font-bold tracking-[0.04em] uppercase">{children}</span>
        {description ? (
          <span className="font-hh-mono text-hh-meta tracking-[0.04em] text-muted-foreground">{description}</span>
        ) : null}
      </label>
    )
  }

  return (
    <label
      data-slot="checkbox-button"
      data-variant="button"
      data-disabled={disabled || undefined}
      className={cn(
        "inline-flex h-(--hh-ctl-chip) cursor-pointer items-center gap-(--hh-gap-led) px-(--hh-pad-chip) font-hh-mono text-hh-ctl font-semibold tracking-[0.06em] uppercase whitespace-nowrap [&_svg:not([class*='size-'])]:size-3.5 [&>svg]:text-muted-foreground has-data-checked:[&>svg]:text-brand",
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
