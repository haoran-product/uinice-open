"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem } from "@/components/citron/select"

/**
 * InlineSelect · Citron Block
 * Inline prose selector framed by a solid 2px black underline and citron highlight on hover or open.
 * Inherits surrounding text scale, uses bold weight when `weight="semibold"`, and opens the neo-brutal Select popup.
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
        "group/inline-select inline-flex max-w-full cursor-pointer items-baseline gap-[4px] rounded-(--cb-radius) border-b-2 border-border px-[4px] align-baseline font-bold text-foreground transition-colors outline-none select-none hover:bg-citron-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:cursor-not-allowed disabled:opacity-45 data-popup-open:bg-primary data-popup-open:text-primary-foreground data-[weight=semibold]:font-extrabold",
        className
      )}
      {...props}
    >
      <SelectPrimitive.Value
        data-slot="inline-select-value"
        placeholder={placeholder}
        className="min-w-0 truncate group-aria-invalid/inline-select:text-destructive data-placeholder:text-ink-quiet"
      />
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon
            aria-hidden="true"
            strokeWidth={2.5}
            className="size-[0.85em] shrink-0 translate-y-[0.1em] self-center text-current transition-transform duration-(--cb-quick) group-data-popup-open/inline-select:rotate-180 motion-reduce:transition-none"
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
