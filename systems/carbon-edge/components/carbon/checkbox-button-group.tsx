"use client"

import * as React from "react"
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/carbon/checkbox"

/**
 * CheckboxButtonGroup · Carbon Edge
 * Multi-select rendered as 0px Carbon selectable tiles (.ce-tile-click) or 40px flush-bordered filter buttons.
 * Selected items acquire a crisp 2px solid IBM Blue inset frame (--ce-brand) and stepped layer fill; checkboxes use Carbon's 16px sharp ink box.
 *   <CheckboxButtonGroup aria-label="Channels" defaultValue={["email"]}>
 *     <CheckboxButton value="email" icon={<MailIcon />}>Email</CheckboxButton>…</CheckboxButtonGroup>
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
          variant === "button" ? "flex flex-wrap gap-2" : "grid grid-cols-[repeat(auto-fill,minmax(192px,1fr))] gap-2",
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
  const tileState =
    "ce-tile-click ce-motion border border-(--ce-rule) select-none has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-(--ce-focus) has-data-checked:border-(--ce-brand) has-data-checked:bg-(--ce-brand-tint) has-data-checked:shadow-[inset_0_0_0_1px_var(--ce-brand)] data-disabled:cursor-not-allowed data-disabled:opacity-45 motion-reduce:transition-none"
  const box = <Checkbox value={value} disabled={disabled} className="after:hidden focus-visible:outline-0" />

  if (variant === "card") {
    return (
      <label
        data-slot="checkbox-button"
        data-variant="card"
        data-disabled={disabled || undefined}
        className={cn(
          "relative grid cursor-pointer content-start gap-2 p-4 text-[14px] leading-[18px] tracking-[0.16px]",
          tileState,
          className
        )}
        {...props}
      >
        <span className="flex items-start justify-between gap-2">
          {icon ? (
            <span
              data-slot="checkbox-button-icon"
              className="grid size-8 place-items-center rounded-none bg-(--ce-layer-02) text-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4"
            >
              {icon}
            </span>
          ) : null}
          <span className={cn(!icon && "order-last ml-auto")}>{box}</span>
        </span>
        <span className="font-semibold text-foreground">{children}</span>
        {description ? <span className="ce-label text-(--ce-ink-secondary)">{description}</span> : null}
      </label>
    )
  }

  return (
    <label
      data-slot="checkbox-button"
      data-variant="button"
      data-disabled={disabled || undefined}
      className={cn(
        "inline-flex h-(--ce-ctl-md) cursor-pointer items-center gap-2 px-4 text-[14px] leading-[18px] font-normal tracking-[0.16px] whitespace-nowrap [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4 [&>svg]:text-(--ce-ink-secondary) has-data-checked:[&>svg]:text-(--ce-brand)",
        tileState,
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
