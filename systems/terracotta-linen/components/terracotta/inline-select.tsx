"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem } from "@/components/terracotta/select"

/**
 * InlineSelect · Terracotta Linen
 * Sentence-level picker that inherits surrounding prose size with a 0.5px translucent-ink underline that shifts to
 * terracotta on hover or open, paired with a 1.5-stroke chevron and the 12px hairline Select popover.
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
        "tl-focus group/inline-select inline-flex max-w-full cursor-pointer items-baseline gap-[0.22em] rounded-(--tl-r-xs) align-baseline font-medium text-foreground outline-none select-none disabled:cursor-not-allowed disabled:opacity-45 data-[weight=semibold]:font-semibold",
        className
      )}
      {...props}
    >
      <SelectPrimitive.Value
        data-slot="inline-select-value"
        placeholder={placeholder}
        className="min-w-0 truncate border-b-(length:--tl-hair-w) border-(--tl-hair-strong) pb-[1px] transition-[border-color,color] duration-(--tl-quick) ease-(--tl-ease) group-hover/inline-select:border-primary group-data-popup-open/inline-select:border-primary group-aria-invalid/inline-select:border-(--tl-danger-border) data-placeholder:text-(--tl-ink-3)"
      />
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-[0.82em] shrink-0 translate-y-[0.08em] self-center text-(--tl-ink-3) transition-transform duration-(--tl-quick) group-hover/inline-select:text-primary group-data-popup-open/inline-select:rotate-180 group-data-popup-open/inline-select:text-primary motion-reduce:transition-none"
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
