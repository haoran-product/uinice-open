"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem } from "@/components/carbon/select"

/**
 * InlineSelect · Carbon Edge
 * Inline IBM Carbon sentence-flow select: 0px sharp trigger with 1px solid bottom rule, IBM Blue ink on hover/open, 2px solid inset focus outline, opening the sharp .ce-float SelectContent list.
 *   <p>Show orders from <InlineSelect aria-label="Period" items={periods} defaultValue="30d" /></p>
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
        "ce-focus ce-motion group/inline-select inline-flex max-w-full cursor-pointer items-baseline gap-1.5 rounded-none border-b border-b-(--ce-field-line) bg-(--ce-field)/60 px-1.5 align-baseline font-ce-sans text-[14px] leading-[18px] font-normal tracking-[0.16px] text-foreground outline-none select-none hover:border-b-(--ce-brand) hover:bg-(--ce-field-hover) hover:text-(--ce-brand-text) disabled:cursor-not-allowed disabled:opacity-45 data-popup-open:border-b-(--ce-brand) data-popup-open:bg-(--ce-field-hover) data-[weight=semibold]:font-semibold",
        className
      )}
      {...props}
    >
      <SelectPrimitive.Value
        data-slot="inline-select-value"
        placeholder={placeholder}
        className="min-w-0 truncate group-aria-invalid/inline-select:text-destructive data-placeholder:text-(--ce-ink-placeholder)"
      />
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon
            aria-hidden="true"
            className="size-[0.85em] shrink-0 translate-y-[0.1em] self-center stroke-[1.5] text-(--ce-ink-secondary) transition-transform duration-110 ease-ce group-data-popup-open/inline-select:rotate-180 motion-reduce:transition-none"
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
