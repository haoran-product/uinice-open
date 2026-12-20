"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { cn } from "@/lib/utils"

/**
 * Radio · Riso Press
 * RadioGroupItem is a 16px registration ring (2px ink line) that fills with a 6px drum-1 dot. RadioCardItem is a
 * printed option slip: 2px ink frame, padding 14/12, 11px mono caps title, mono figure on the right; picked = 2px drum-1
 * full frame, soft carmine tint, and the drum-2 plate 2px off register.
 * <RadioCards defaultValue="a"><RadioCardItem value="a" meta="¥12">Riso A4</RadioCardItem></RadioCards>
 */
function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-group" className={cn("grid w-full gap-[10px]", className)} {...props} />
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "peer relative inline-grid size-[16px] shrink-0 cursor-pointer place-items-center rounded-full border-2 border-(--dr-rule) outline-none after:absolute after:-inset-[8px] after:rounded-full before:size-[6px] before:rounded-full before:bg-primary before:opacity-0 hover:border-(--dr-ink-blue) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) aria-invalid:border-destructive data-checked:border-foreground data-checked:before:opacity-100 data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:opacity-40",
        className
      )}
      {...props}
    />
  )
}

function RadioCards({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-cards" className={cn("grid w-full gap-[10px]", className)} {...props} />
}

function RadioCardItem({
  className,
  children,
  value,
  meta,
  description,
  disabled,
  ...props
}: Omit<React.ComponentProps<"label">, "children"> & {
  value: RadioPrimitive.Root.Props["value"]
  children: React.ReactNode
  meta?: React.ReactNode
  description?: React.ReactNode
  disabled?: boolean
}) {
  return (
    <label
      data-slot="radio-card-item"
      data-disabled={disabled || undefined}
      className={cn(
        "relative flex cursor-pointer items-center gap-[12px] border-2 border-(--dr-rule) bg-card px-[14px] py-[12px] select-none hover:bg-surface-2 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--dr-ink-blue) has-data-checked:border-primary has-data-checked:bg-(--dr-pink-soft) has-data-checked:shadow-[2px_2px_0_0_var(--dr-ink-blue)] data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:opacity-40",
        className
      )}
      {...props}
    >
      <RadioGroupItem value={value} disabled={disabled} className="after:hidden focus-visible:outline-0" />
      <span className="grid min-w-0 flex-1 gap-[4px]">
        <span className="truncate font-dr-mono text-[11px] leading-[1.3] font-bold tracking-[0.18em] uppercase">{children}</span>
        {description ? <span className="text-[14px] leading-[1.5] text-muted-foreground">{description}</span> : null}
      </span>
      {meta != null ? (
        <span data-slot="radio-card-meta" className="dr-num ml-auto shrink-0 text-[26px] leading-none font-bold text-(--dr-brand-text)">
          {meta}
        </span>
      ) : null}
    </label>
  )
}

export { RadioGroup, RadioGroupItem, RadioCards, RadioCardItem }
