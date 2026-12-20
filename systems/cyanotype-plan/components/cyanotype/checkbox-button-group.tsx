"use client"

import * as React from "react"
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/cyanotype/checkbox"

/**
 * CheckboxButtonGroup · Cyanotype Plan
 * Blueprint multi-select: variant="button" renders 36px 4px-radius tool keys (--hb-h-ind); variant="card"
 * renders 6px-radius flow nodes (.hb-node, 16px pad). Checked items lock full-perimeter border-primary with
 * .hb-selected blueprint tint (no left vertical bar).
 *   <CheckboxButtonGroup aria-label="Channels" defaultValue={["email"]}><CheckboxButton value="email">Email</CheckboxButton></CheckboxButtonGroup>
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
          variant === "button" ? "flex flex-wrap gap-(--hb-gap-tight)" : "grid grid-cols-[repeat(auto-fill,minmax(196px,1fr))] gap-(--hb-gap-tight)",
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
    "hb-press border border-(--hb-rule) bg-card text-foreground transition-[background-color,border-color,color] duration-(--hb-quick) ease-(--hb-ease) select-none has-focus-visible:outline-[1.5px] has-focus-visible:outline-offset-2 has-focus-visible:outline-primary has-data-checked:hb-selected data-disabled:cursor-not-allowed data-disabled:opacity-45 motion-reduce:transition-none [&:not(:has([data-checked])):hover]:border-(--hb-dash) [&:not(:has([data-checked])):hover]:bg-(--hb-well)/60"
  const box = <Checkbox value={value} disabled={disabled} className="after:hidden focus-visible:outline-none" />

  if (variant === "card") {
    return (
      <label
        data-slot="checkbox-button"
        data-variant="card"
        data-disabled={disabled || undefined}
        className={cn("hb-node relative grid cursor-pointer content-start gap-(--hb-gap-tight) p-(--hb-pad-node) font-hb-sans text-[14px]", frame, className)}
        {...props}
      >
        <span className="flex items-start justify-between gap-(--hb-gap-item)">
          {icon ? (
            <span
              data-slot="checkbox-button-icon"
              className="hb-tool mb-[6px] grid size-(--hb-h-sm) place-items-center bg-(--hb-well) text-(--hb-brand-text) [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]"
            >
              {icon}
            </span>
          ) : null}
          <span className={cn(!icon && "order-last ms-auto")}>{box}</span>
        </span>
        <span className="hb-display text-[15px]">{children}</span>
        {description ? <span className="text-[12px] leading-[18px] text-muted-foreground">{description}</span> : null}
      </label>
    )
  }

  return (
    <label
      data-slot="checkbox-button"
      data-variant="button"
      data-disabled={disabled || undefined}
      className={cn(
        "hb-tool inline-flex h-(--hb-h-ind) cursor-pointer items-center gap-(--hb-gap-item) px-(--hb-pad-btn) font-hb-sans text-[13px] font-medium whitespace-nowrap [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[15px] [&>svg]:text-(--hb-ink-dim) has-data-checked:[&>svg]:text-(--hb-brand)",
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
