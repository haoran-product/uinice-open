"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem } from "@/components/sage/select"

/**
 * InlineSelect · Sage Botanica
 * Sentence-level botanical select: inherits surrounding type size, marks the editable phrase with a 2px herbal sage stem underline
 * and a 1.5px-stroke chevron, opening an .sb-canopy menu.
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
        "group/inline-select inline-flex max-w-full cursor-pointer items-baseline gap-[0.24em] rounded-[8px] bg-(--sb-leaf)/65 px-[6px] py-[1px] align-baseline font-medium text-(--sb-brand-text) transition-colors duration-[180ms] ease-(--sb-ease) outline-none select-none hover:bg-(--sb-leaf) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-45 data-[weight=semibold]:font-semibold",
        className
      )}
      {...props}
    >
      <SelectPrimitive.Value
        data-slot="inline-select-value"
        placeholder={placeholder}
        className="min-w-0 truncate underline decoration-primary/60 decoration-[2px] underline-offset-[0.26em] transition-[text-decoration-color] group-hover/inline-select:decoration-primary group-data-popup-open/inline-select:decoration-primary group-aria-invalid/inline-select:decoration-destructive data-placeholder:text-(--sb-mist)"
      />
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-[0.82em] shrink-0 translate-y-[0.08em] self-center text-primary transition-transform duration-[180ms] ease-(--sb-ease) group-data-popup-open/inline-select:rotate-180 motion-reduce:transition-none"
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
