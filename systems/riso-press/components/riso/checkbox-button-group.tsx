"use client"

import * as React from "react"
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/riso/checkbox"

/**
 * CheckboxButtonGroup · Riso Press
 * Multi-select set as ballot slugs: square-cut, 2px ink frame, 11px mono +18% caps, 38px tall; ticked = drum-1 plate
 * printed 2px off register. variant="card": print tiles with a drum-2 icon, 20px condensed title and the note under a 1px hairline.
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
          variant === "button" ? "flex flex-wrap gap-[10px]" : "grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-[14px]",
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
  const slug =
    "border-2 border-(--dr-rule) bg-card select-none has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--dr-ink-blue) has-data-checked:shadow-[2px_2px_0_0_var(--primary)] data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:opacity-40"
  const box = <Checkbox value={value} disabled={disabled} className="after:hidden" />

  if (variant === "card") {
    return (
      <label
        data-slot="checkbox-button"
        data-variant="card"
        data-disabled={disabled || undefined}
        className={cn("grid cursor-pointer grid-cols-[1fr_auto] content-start gap-x-[10px] gap-y-[6px] px-[14px] py-[12px]", slug, className)}
        {...props}
      >
        {icon ? (
          <span
            data-slot="checkbox-button-icon"
            className="col-start-1 text-(--dr-ink-blue) [&_svg:not([class*='size-'])]:size-[18px]"
          >
            {icon}
          </span>
        ) : null}
        <span className="col-start-2 row-start-1">{box}</span>
        <span className="col-span-2 font-dr-display text-[20px] leading-[0.92] font-bold tracking-[0.06em] uppercase">{children}</span>
        {description ? (
          <span className="col-span-2 border-t border-foreground/40 pt-[6px] text-[14px] leading-[1.5] text-muted-foreground">
            {description}
          </span>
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
        "inline-flex h-(--dr-ctl-h) cursor-pointer items-center gap-[8px] px-[14px] font-dr-mono text-[11px] font-bold tracking-[0.18em] whitespace-nowrap uppercase [&_svg:not([class*='size-'])]:size-[14px] has-data-checked:[&>svg]:text-(--dr-brand-text)",
        slug,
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
