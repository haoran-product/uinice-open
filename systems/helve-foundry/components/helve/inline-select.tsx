"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem } from "@/components/helve/select"

/**
 * InlineSelect · Helve Foundry
 * Sentence-embedded Swiss picker anchored by a crisp 1px ink underline that shifts cadmium yellow on hover
 * or open, using .ha-focus outline and the standard .ha-menu-panel SelectContent popup.
 */
type InlineSelectItems = { value: string; label: React.ReactNode; disabled?: boolean }[] | Record<string, React.ReactNode>

function InlineSelectTrigger({
  className,
  weight = "medium",
  placeholder,
  ...props
}: SelectPrimitive.Trigger.Props & { weight?: "medium" | "semibold"; placeholder?: React.ReactNode }) {
  return (
    <SelectPrimitive.Trigger
      data-slot="inline-select-trigger"
      data-weight={weight}
      className={cn(
        "ha-focus group/inline-select inline-flex max-w-full cursor-pointer items-baseline gap-[4px] border-b border-(--ha-ink-line) pb-px align-baseline font-medium text-foreground transition-colors duration-(--ha-quick) ease-ha select-none hover:border-b-primary disabled:cursor-not-allowed disabled:opacity-40 data-popup-open:border-b-primary data-[weight=semibold]:font-bold aria-invalid:border-b-destructive",
        className
      )}
      {...props}
    >
      <SelectPrimitive.Value data-slot="inline-select-value" placeholder={placeholder} className="min-w-0 truncate data-placeholder:text-(--ha-dim)" />
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-[0.85em] shrink-0 translate-y-[0.08em] self-center text-(--ha-dim) transition-transform duration-(--ha-quick) ease-ha group-data-popup-open/inline-select:rotate-180 motion-reduce:transition-none"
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
    <Select items={labels} value={value} defaultValue={defaultValue} onValueChange={(next) => onValueChange?.(next as string | null)} disabled={disabled}>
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
