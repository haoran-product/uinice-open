"use client"

/**
 * InlineSelect · Linen Echo
 * Compact 32px 8px-radius bordered inline filter dropdown (.le-outline-btn) opening a 14px
 * 6-layer shadow menu; resolves human-readable option labels automatically.
 */

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronDownIcon } from "lucide-react"

import { SelectContent, SelectItem, SelectValue } from "@/components/linen/select"
import { cn } from "@/lib/utils"

type InlineSelectItems =
  | Record<string, React.ReactNode>
  | Array<{ value: string; label: React.ReactNode }>

function InlineSelectTrigger({
  className,
  weight = "medium",
  size = "sm",
  children,
  ...props
}: SelectPrimitive.Trigger.Props & {
  weight?: "medium" | "semibold"
  size?: "sm" | "default"
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="inline-select-trigger"
      data-size={size}
      className={cn(
        size === "default" ? "le-chevron-row w-auto" : "le-outline-btn rounded-[8px]",
        "le-focus le-press cursor-pointer font-le-sans",
        weight === "semibold" ? "font-semibold" : "font-medium",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon className="text-(--le-muted)">
        <ChevronDownIcon className="size-[13px]" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

function InlineSelect({
  items,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Choose...",
  weight = "medium",
  className,
  ...props
}: Omit<SelectPrimitive.Trigger.Props, "value" | "defaultValue" | "onValueChange"> & {
  items: InlineSelectItems
  value?: string | null
  defaultValue?: string
  onValueChange?: (value: string | null) => void
  placeholder?: string
  weight?: "medium" | "semibold"
}) {
  const entries = React.useMemo(
    () =>
      Array.isArray(items)
        ? items
        : Object.entries(items).map(([k, v]) => ({ value: k, label: v })),
    [items]
  )

  const labelMap = React.useMemo(() => {
    const out: Record<string, React.ReactNode> = {}
    for (const entry of entries) out[entry.value] = entry.label
    return out
  }, [entries])

  return (
    <SelectPrimitive.Root
      items={labelMap}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(val) => onValueChange?.(val == null ? null : String(val))}
    >
      <InlineSelectTrigger weight={weight} className={className} {...props}>
        <SelectValue placeholder={placeholder} />
      </InlineSelectTrigger>
      <SelectContent>
        {entries.map((entry) => (
          <SelectItem key={entry.value} value={entry.value}>
            {entry.label}
          </SelectItem>
        ))}
      </SelectContent>
    </SelectPrimitive.Root>
  )
}

export { InlineSelect, InlineSelectTrigger }
