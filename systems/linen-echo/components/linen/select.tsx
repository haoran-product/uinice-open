"use client"

/**
 * Select · Linen Echo
 * Measured 40px 10px-radius bordered selector row (.le-chevron-row) with trailing chevron and a
 * 16px 6-layer shadow dropdown popup (.le-float-6); resolves visible item labels automatically.
 */

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { CheckIcon, ChevronDownIcon, ChevronRightIcon, ChevronUpIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function extractText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(extractText).join("")
  if (React.isValidElement(node)) {
    const props = node.props as { children?: React.ReactNode }
    return extractText(props.children)
  }
  return ""
}

function collectSelectLabels(node: React.ReactNode, out: Record<string, string>) {
  React.Children.forEach(node, (child) => {
    if (!React.isValidElement(child)) return
    const props = child.props as { value?: unknown; children?: React.ReactNode }
    if (child.type === SelectItem && typeof props.value === "string") {
      const label = extractText(props.children).trim()
      if (label) out[props.value] = label
    } else if (props.children) {
      collectSelectLabels(props.children, out)
    }
  })
}

function Select<Value, Multiple extends boolean | undefined = false>({
  items,
  children,
  ...props
}: SelectPrimitive.Root.Props<Value, Multiple>) {
  const autoItems = React.useMemo(() => {
    if (items) return items
    const map: Record<string, string> = {}
    collectSelectLabels(children, map)
    return Object.keys(map).length > 0 ? map : undefined
  }, [items, children])

  return (
    <SelectPrimitive.Root data-slot="select" items={autoItems} {...props}>
      {children}
    </SelectPrimitive.Root>
  )
}

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return <SelectPrimitive.Group data-slot="select-group" className={cn("p-[2px]", className)} {...props} />
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("truncate text-left data-placeholder:text-(--le-faint)", className)}
      {...props}
    />
  )
}

function SelectTrigger({
  className,
  size = "default",
  indicator = "chevron-right",
  children,
  ...props
}: SelectPrimitive.Trigger.Props & {
  size?: "sm" | "default" | "lg"
  indicator?: "chevron-right" | "chevron-down"
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "le-chevron-row le-focus cursor-pointer whitespace-nowrap disabled:pointer-events-none disabled:opacity-40",
        size === "sm" && "min-h-[32px] px-[10px] py-[4px] text-[13px]",
        size === "default" && "min-h-[40px] px-[12px] py-[6px] text-[14px]",
        size === "lg" && "min-h-[44px] rounded-[12px] px-[14px] text-[14px]",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon className="shrink-0 text-(--le-muted)">
        {indicator === "chevron-down" ? (
          <ChevronDownIcon className="size-[15px]" />
        ) : (
          <ChevronRightIcon className="size-[15px]" />
        )}
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  sideOffset = 6,
  align = "start",
  ...props
}: SelectPrimitive.Popup.Props & {
  sideOffset?: number
  align?: "start" | "center" | "end"
}) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner sideOffset={sideOffset} align={align} className="z-50 outline-none">
        <SelectPrimitive.Popup
          data-slot="select-content"
          className={cn("le-menu-surface max-h-[300px] min-w-[var(--anchor-width)] overflow-y-auto", className)}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List className="flex flex-col gap-[2px]">{children}</SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({ className, ...props }: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn("le-menu-label", className)}
      {...props}
    />
  )
}

function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn("le-menu-row min-h-[36px] w-full justify-between text-[14px]", className)}
      {...props}
    >
      <SelectPrimitive.ItemText className="truncate">{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="shrink-0 text-foreground">
        <CheckIcon className="size-[15px]" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("le-menu-sep", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn("flex items-center justify-center py-[4px] text-(--le-muted)", className)}
      {...props}
    >
      <ChevronUpIcon className="size-[14px]" />
    </SelectPrimitive.ScrollUpArrow>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn("flex items-center justify-center py-[4px] text-(--le-muted)", className)}
      {...props}
    >
      <ChevronDownIcon className="size-[14px]" />
    </SelectPrimitive.ScrollDownArrow>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
