"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem } from "@/components/riso/select"

/**
 * InlineSelect · Riso Press
 * A select set inside a sentence: the value is printed in the running text with a 2px drum-1 under-rule
 * (blue on hover) and a small square chevron; it takes the surrounding font size. The list is the Select overlay.
 *   <p>Show orders from <InlineSelect aria-label="Period" items={periods} defaultValue="30d" /></p>
 * `items` is an array of { value, label } or a value → label record. `weight="semibold"` for headings.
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
        "group/inline-select inline-flex max-w-full cursor-pointer items-baseline gap-[4px] align-baseline font-medium text-foreground outline-none select-none focus-visible:bg-(--dr-ink-yellow-soft) disabled:cursor-not-allowed disabled:opacity-40 data-[weight=semibold]:font-bold",
        className
      )}
      {...props}
    >
      <SelectPrimitive.Value
        data-slot="inline-select-value"
        placeholder={placeholder}
        className="min-w-0 truncate border-b-2 border-primary pb-px group-hover/inline-select:border-(--dr-ink-blue) group-aria-invalid/inline-select:border-destructive data-placeholder:font-dr-mono data-placeholder:text-[0.8em] data-placeholder:tracking-[0.18em] data-placeholder:text-faint data-placeholder:uppercase"
      />
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon
            aria-hidden="true"
            strokeWidth={3}
            className="size-[0.8em] shrink-0 self-center text-(--dr-brand-text) group-data-popup-open/inline-select:rotate-180"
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
