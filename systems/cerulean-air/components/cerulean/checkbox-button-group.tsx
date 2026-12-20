"use client"

import * as React from "react"
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/cerulean/checkbox"

/**
 * CheckboxButtonGroup · Cerulean Air
 * Multi-select drawn as 40px full-pill capsules (variant="button") or 20px borderless white tiles (variant="card") with 32px sunken icon badges;
 * checked options shift into Cerulean Air's soft sky-tint wash (--ca-tint / --ca-tint-ink).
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
          variant === "button" ? "flex flex-wrap gap-[8px]" : "grid grid-cols-[repeat(auto-fill,minmax(196px,1fr))] gap-[12px]",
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
  const surface =
    "border border-border bg-card text-foreground transition-[background-color,border-color,color] duration-200 ease-ca select-none has-focus-visible:outline-[1.5px] has-focus-visible:outline-offset-[2px] has-focus-visible:outline-ring has-data-checked:border-primary/45 has-data-checked:bg-(--ca-tint) has-data-checked:text-(--ca-tint-ink) data-disabled:cursor-not-allowed data-disabled:opacity-45 motion-reduce:transition-none hover:border-(--ca-line-strong)"
  const box = <Checkbox value={value} disabled={disabled} className="after:hidden focus-visible:outline-none" />

  if (variant === "card") {
    return (
      <label
        data-slot="checkbox-button"
        data-variant="card"
        data-disabled={disabled || undefined}
        className={cn("relative grid cursor-pointer content-start gap-[8px] rounded-[20px] p-[18px] text-[14px]", surface, className)}
        {...props}
      >
        <span className="flex items-start justify-between gap-[10px]">
          {icon ? (
            <span
              data-slot="checkbox-button-icon"
              className="grid size-[32px] place-items-center rounded-[10px] bg-(--ca-sunken) text-foreground [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[16px]"
            >
              {icon}
            </span>
          ) : null}
          <span className={cn(!icon && "order-last ml-auto")}>{box}</span>
        </span>
        <span className="font-ca-display text-[15px] font-medium">{children}</span>
        {description ? <span className="text-[12px] leading-[1.4] text-muted-foreground">{description}</span> : null}
      </label>
    )
  }

  return (
    <label
      data-slot="checkbox-button"
      data-variant="button"
      data-disabled={disabled || undefined}
      className={cn(
        "ca-press inline-flex h-[40px] cursor-pointer items-center gap-[8px] rounded-full px-[16px] text-[14px] font-normal whitespace-nowrap [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[15px]",
        surface,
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
