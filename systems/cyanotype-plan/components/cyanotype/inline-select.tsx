"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem } from "@/components/cyanotype/select"

/**
 * InlineSelect · Cyanotype Plan
 * Inline drafting selector embedded in prose: blueprint dashed underline (1.5px --hb-dash) with subtle
 * .hb-select highlight on hover/open and a 1.5px stroke chevron; opens the blueprint .hb-overlay Select popup.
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
        "hb-press group/inline-select inline-flex max-w-full cursor-pointer items-baseline gap-[4px] rounded-(--hb-r-ctl) border border-transparent px-[5px] align-baseline font-hb-sans font-medium text-foreground outline-none transition-[background-color,border-color] duration-(--hb-quick) ease-(--hb-ease) select-none hover:border-(--hb-rule) hover:bg-(--hb-select)/55 focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-primary data-popup-open:hb-selected disabled:cursor-not-allowed disabled:opacity-45 data-[weight=semibold]:font-semibold",
        className
      )}
      {...props}
    >
      <SelectPrimitive.Value
        data-slot="inline-select-value"
        placeholder={placeholder}
        className="min-w-0 truncate underline decoration-(--hb-dash) decoration-dashed decoration-[1.5px] underline-offset-[0.26em] transition-[text-decoration-color,color] duration-(--hb-quick) ease-(--hb-ease) group-hover/inline-select:text-(--hb-select-ink) group-hover/inline-select:decoration-primary group-data-popup-open/inline-select:text-(--hb-select-ink) group-data-popup-open/inline-select:decoration-primary group-aria-invalid/inline-select:decoration-destructive data-placeholder:font-hb-mono data-placeholder:text-(--hb-ink-dim)"
      />
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-[0.85em] shrink-0 translate-y-[0.1em] self-center text-(--hb-ink-dim) transition-transform duration-(--hb-quick) ease-(--hb-ease) group-hover/inline-select:text-(--hb-brand) group-data-popup-open/inline-select:rotate-180 group-data-popup-open/inline-select:text-(--hb-brand) motion-reduce:transition-none"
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
