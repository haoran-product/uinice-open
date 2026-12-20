"use client"

import * as React from "react"
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/helve/checkbox"

/**
 * CheckboxButtonGroup · Helve Foundry
 * Multi-select set as 35px square-cut ink-framed specimen buttons (`variant="button"`) or 2px .ha-specimen
 * cards (`variant="card"`) with 34px .ha-badge-cell icon tiles. Ticked items flood cadmium wash with a 2px
 * horizontal cadmium top rule.
 */
type Variant = "button" | "card"
const VariantContext = React.createContext<Variant>("button")

function CheckboxButtonGroup({ className, variant = "button", ...props }: CheckboxGroupPrimitive.Props & { variant?: Variant }) {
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
  value: string
  icon?: React.ReactNode
  description?: React.ReactNode
  disabled?: boolean
  children: React.ReactNode
}) {
  const variant = React.useContext(VariantContext)
  const frame =
    "ha-press ha-focus border border-(--ha-hair) bg-card font-ha-sans shadow-none transition-colors duration-(--ha-quick) ease-ha select-none has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary has-data-checked:border-(--ha-ink-line) has-data-checked:bg-(--ha-wash) has-data-checked:text-(--ha-wash-ink) data-disabled:cursor-not-allowed data-disabled:opacity-40 [&:not(:has([data-checked])):hover]:border-(--ha-ink-line) [&:not(:has([data-checked])):hover]:bg-(--ha-tray)"
  const box = <Checkbox value={value} disabled={disabled} className="after:hidden focus-visible:outline-none" />

  if (variant === "card") {
    return (
      <label
        data-slot="checkbox-button"
        data-variant="card"
        data-disabled={disabled || undefined}
        className={cn(
          "ha-callout-plate relative grid cursor-pointer content-start gap-[8px] rounded-(--ha-ctl-r) p-[16px] text-[15px] leading-[1.3] has-data-checked:border-foreground",
          frame,
          className
        )}
        {...props}
      >
        <span className="flex items-start justify-between gap-[10px]">
          {icon ? (
            <span
              data-slot="checkbox-button-icon"
              className="ha-badge-cell mb-[4px] grid size-[34px] place-items-center rounded-(--ha-ctl-r) border border-(--ha-hair) bg-(--ha-tray) text-foreground [&_svg]:size-[16px] [&_svg]:stroke-[1.5]"
            >
              {icon}
            </span>
          ) : null}
          <span className={cn(!icon && "order-last ml-auto")}>{box}</span>
        </span>
        <span className="ha-display font-ha-display text-[16px] leading-[1.2] font-bold tracking-[-0.02em] text-foreground">
          {children}
        </span>
        {description ? <span className="text-[13px] leading-[1.45] text-muted-foreground">{description}</span> : null}
      </label>
    )
  }

  return (
    <label
      data-slot="checkbox-button"
      data-variant="button"
      data-disabled={disabled || undefined}
      className={cn(
        "inline-flex h-(--ha-ctl-sm) cursor-pointer items-center gap-[8px] rounded-(--ha-ctl-r) px-[14px] text-[14px] leading-none font-medium whitespace-nowrap [&_svg]:size-[15px] [&_svg]:stroke-[1.5]",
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
