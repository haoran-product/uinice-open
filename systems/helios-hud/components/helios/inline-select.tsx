"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem } from "@/components/helios/select"

/**
 * InlineSelect · Helios HUD
 * Inline bracketed telemetry selector that embeds inside a readout sentence: Azeret Mono bracketed `[ VALUE ]`
 * with a 1.5px primary bottom rule, rotating chevron, and the standard bracketed Select popup.
 * Usage: <p>Inspect window <InlineSelect aria-label="Period" items={periods} defaultValue="30d" /></p>
 */
type InlineSelectItems = { value: string; label: React.ReactNode; disabled?: boolean }[] | Record<string, React.ReactNode>

function InlineSelectTrigger({
  className,
  weight = "medium",
  placeholder,
  ...props
}: SelectPrimitive.Trigger.Props & {
  weight?: "medium" | "semibold"
  placeholder?: React.ReactNode
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="inline-select-trigger"
      data-weight={weight}
      className={cn(
        "group/inline-select inline-flex max-w-full cursor-pointer items-baseline gap-(--hh-gap-led) rounded-none border-b-(length:--hh-frame) border-primary/70 bg-soft/45 px-(--hh-gap-led) align-baseline font-hh-mono text-[0.95em] font-medium tracking-[0.04em] uppercase text-(--hh-brand-text) outline-none select-none transition-colors duration-(--hh-quick) ease-hh hover:border-primary hover:bg-soft focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40 data-[weight=semibold]:font-bold data-popup-open:border-primary data-popup-open:bg-soft",
        className
      )}
      {...props}
    >
      <span aria-hidden className="text-faint">[</span>
      <SelectPrimitive.Value
        data-slot="inline-select-value"
        placeholder={placeholder}
        className="min-w-0 truncate data-placeholder:text-muted-foreground"
      />
      <span aria-hidden className="text-faint">]</span>
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon
            aria-hidden="true"
            className="size-[0.85em] shrink-0 self-center text-(--hh-brand-text) transition-transform duration-(--hh-hover) group-data-popup-open/inline-select:rotate-180 motion-reduce:transition-none"
          />
        }
      />
    </SelectPrimitive.Trigger>
  )
}

function InlineSelect({
  items,
  value,
  defaultValue,
  onValueChange,
  placeholder = "choose",
  weight,
  disabled,
  className,
  align = "start",
  ...props
}: Omit<SelectPrimitive.Trigger.Props, "value" | "defaultValue" | "onValueChange"> & {
  items: InlineSelectItems
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  placeholder?: React.ReactNode
  weight?: "medium" | "semibold"
  align?: "start" | "center" | "end"
}) {
  const list = Array.isArray(items) ? items : Object.entries(items).map(([v, label]) => ({ value: v, label, disabled: false }))
  const labels = React.useMemo(() => Object.fromEntries(list.map((it) => [it.value, it.label])), [list])
  return (
    <Select
      items={labels}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(next as string | null)}
      disabled={disabled}
    >
      <InlineSelectTrigger weight={weight} placeholder={placeholder} className={className} {...props} />
      <SelectContent align={align}>
        {list.map((it) => (
          <SelectItem key={it.value} value={it.value} disabled={it.disabled}>
            {it.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export { InlineSelect, InlineSelectTrigger }
