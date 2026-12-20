"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Select · Riso Press
 * Trigger is a form line (38px, sm 30px, 2px ink under-rule, square chevron cell). The list is a printed overlay:
 * 2px ink frame, 3px drum-2 plate off register, 34px ledger rows split by 40% hairlines; the picked row highlights in soft carmine tint, bold drum-1 type, and a blue .dr-chip mark.
 * <Select><SelectTrigger><SelectValue placeholder="Stock" /></SelectTrigger><SelectContent><SelectItem value="cream">Cream</SelectItem></SelectContent></Select>
 */
const Select = SelectPrimitive.Root

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("border-t border-foreground/40 first:border-t-0", className)}
      {...props}
    />
  )
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("flex min-w-0 flex-1 truncate text-left", className)}
      {...props}
    />
  )
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: SelectPrimitive.Trigger.Props & {
  size?: "sm" | "default"
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "group/select-trigger dr-line-field flex w-full min-w-0 cursor-pointer items-center justify-between gap-[10px] text-[14px] whitespace-nowrap outline-none select-none disabled:cursor-not-allowed disabled:border-dashed disabled:opacity-50 data-placeholder:font-dr-mono data-placeholder:text-[11px] data-placeholder:tracking-[0.18em] data-placeholder:text-faint data-placeholder:uppercase data-popup-open:border-primary data-[size=default]:h-(--dr-ctl-h) data-[size=sm]:h-(--dr-ctl-h-sm) data-[size=sm]:text-[12px] *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-[8px] [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={
          <span className="grid size-[18px] place-items-center bg-foreground text-background group-data-popup-open/select-trigger:bg-primary">
            <ChevronDownIcon className="size-[12px]" strokeWidth={3} />
          </span>
        }
      />
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  alignItemWithTrigger = false,
  ...props
}: SelectPrimitive.Popup.Props &
  Pick<SelectPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger">) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="isolate z-50 outline-none"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          data-align-trigger={alignItemWithTrigger}
          className={cn(
            "dr-overlay max-h-(--available-height) w-(--anchor-width) min-w-[180px] origin-(--transform-origin) overflow-y-auto rounded-none outline-none transition-[opacity,translate] duration-(--dr-quick) data-ending-style:translate-y-[-2px] data-ending-style:opacity-0 data-starting-style:translate-y-[-2px] data-starting-style:opacity-0 data-[align-trigger=true]:transition-none motion-reduce:transition-none",
            className
          )}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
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
      className={cn("dr-label px-[12px] pt-[10px] pb-[4px] text-(--dr-ink-blue)", className)}
      {...props}
    />
  )
}

function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex min-h-(--dr-row-h) w-full cursor-pointer items-center gap-[8px] border-b border-foreground/40 px-[12px] text-[14px] outline-none select-none last:border-b-0 data-disabled:pointer-events-none data-disabled:opacity-40 data-highlighted:bg-surface-2 data-[selected]:bg-(--dr-pink-soft) data-[selected]:font-bold data-[selected]:text-(--dr-brand-text) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[14px]",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 items-center gap-[8px] whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator render={<span aria-hidden="true" className="dr-chip" />}>set</SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none h-[2px] bg-(--dr-rule)", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn("sticky top-0 z-10 flex h-[18px] w-full items-center justify-center bg-foreground text-background", className)}
      {...props}
    >
      <ChevronUpIcon className="size-[12px]" strokeWidth={3} />
    </SelectPrimitive.ScrollUpArrow>
  )
}

function SelectScrollDownButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn("sticky bottom-0 z-10 flex h-[18px] w-full items-center justify-center bg-foreground text-background", className)}
      {...props}
    >
      <ChevronDownIcon className="size-[12px]" strokeWidth={3} />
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
