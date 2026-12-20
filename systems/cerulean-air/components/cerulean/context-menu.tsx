"use client"

import * as React from "react"
import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu"
import { CheckIcon, ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Kbd } from "@/components/cerulean/kbd"

/**
 * ContextMenu · Cerulean Air
 * Right-click 24px .ca-float menu mirroring DropdownMenu: Elevation/Float shadow, 10px inner padding,
 * 40px 14px-rounded rows that wash into --ca-tint on highlight, 1.35px icons, and circular sky-tint check orbs.
 */
const popupClass =
  "ca-float z-50 max-h-(--available-height) w-max min-w-[204px] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-[24px] p-[10px] text-[13px] transition-[opacity,scale] duration-200 ease-ca outline-none data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-instant:transition-none data-starting-style:scale-[0.97] data-starting-style:opacity-0 motion-reduce:transition-none"

const itemClass =
  "group/context-menu-item relative flex h-[40px] cursor-pointer items-center gap-[10px] rounded-[14px] px-[12px] text-[13px] font-normal outline-none select-none transition-colors duration-150 ease-ca data-disabled:pointer-events-none data-disabled:opacity-40 data-highlighted:bg-(--ca-tint) data-highlighted:text-(--ca-tint-ink) data-inset:pl-[36px] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[16px] [&_svg:not([class*='text-'])]:text-muted-foreground data-highlighted:[&_svg:not([class*='text-'])]:text-(--ca-tint-ink)"

function ContextMenu({ ...props }: ContextMenuPrimitive.Root.Props) {
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />
}

function ContextMenuPortal({ ...props }: ContextMenuPrimitive.Portal.Props) {
  return <ContextMenuPrimitive.Portal data-slot="context-menu-portal" {...props} />
}

function ContextMenuTrigger({ className, ...props }: ContextMenuPrimitive.Trigger.Props) {
  return <ContextMenuPrimitive.Trigger data-slot="context-menu-trigger" className={cn("select-none", className)} {...props} />
}

function ContextMenuContent({
  className,
  align = "start",
  alignOffset = 6,
  side = "right",
  sideOffset = 0,
  ...props
}: ContextMenuPrimitive.Popup.Props &
  Pick<ContextMenuPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Positioner
        className="isolate z-50 outline-none"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
      >
        <ContextMenuPrimitive.Popup data-slot="context-menu-content" className={cn(popupClass, className)} {...props} />
      </ContextMenuPrimitive.Positioner>
    </ContextMenuPrimitive.Portal>
  )
}

function ContextMenuGroup({ ...props }: ContextMenuPrimitive.Group.Props) {
  return <ContextMenuPrimitive.Group data-slot="context-menu-group" {...props} />
}

function ContextMenuLabel({ className, inset, ...props }: ContextMenuPrimitive.GroupLabel.Props & { inset?: boolean }) {
  return (
    <ContextMenuPrimitive.GroupLabel
      data-slot="context-menu-label"
      data-inset={inset}
      className={cn("ca-micro px-[12px] pt-[8px] pb-[4px] uppercase data-inset:pl-[36px]", className)}
      {...props}
    />
  )
}

function ContextMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: ContextMenuPrimitive.Item.Props & { inset?: boolean; variant?: "default" | "destructive" }) {
  return (
    <ContextMenuPrimitive.Item
      data-slot="context-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        itemClass,
        "data-[variant=destructive]:text-(--ca-down) data-[variant=destructive]:data-highlighted:bg-(--ca-down-tint) data-[variant=destructive]:data-highlighted:text-(--ca-down) data-[variant=destructive]:*:[svg]:text-(--ca-down)!",
        className
      )}
      {...props}
    />
  )
}

function ContextMenuSub({ ...props }: ContextMenuPrimitive.SubmenuRoot.Props) {
  return <ContextMenuPrimitive.SubmenuRoot data-slot="context-menu-sub" {...props} />
}

function ContextMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: ContextMenuPrimitive.SubmenuTrigger.Props & { inset?: boolean }) {
  return (
    <ContextMenuPrimitive.SubmenuTrigger
      data-slot="context-menu-sub-trigger"
      data-inset={inset}
      className={cn(itemClass, "data-popup-open:bg-(--ca-sunken)", className)}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto size-[14px]" />
    </ContextMenuPrimitive.SubmenuTrigger>
  )
}

function ContextMenuSubContent({
  align = "start",
  alignOffset = -8,
  side = "right",
  sideOffset = 6,
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuContent>) {
  return (
    <ContextMenuContent
      data-slot="context-menu-sub-content"
      className={cn("min-w-[160px]", className)}
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  )
}

function ContextMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: ContextMenuPrimitive.CheckboxItem.Props & { inset?: boolean }) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      data-slot="context-menu-checkbox-item"
      data-inset={inset}
      className={cn(itemClass, "pr-[36px]", className)}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute right-[10px] grid size-[20px] place-items-center rounded-full bg-(--ca-tint)" data-slot="context-menu-checkbox-item-indicator">
        <ContextMenuPrimitive.CheckboxItemIndicator>
          <CheckIcon className="size-[12px] text-(--ca-tint-ink)" strokeWidth={2.2} />
        </ContextMenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  )
}

function ContextMenuRadioGroup({ ...props }: ContextMenuPrimitive.RadioGroup.Props) {
  return <ContextMenuPrimitive.RadioGroup data-slot="context-menu-radio-group" {...props} />
}

function ContextMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: ContextMenuPrimitive.RadioItem.Props & { inset?: boolean }) {
  return (
    <ContextMenuPrimitive.RadioItem
      data-slot="context-menu-radio-item"
      data-inset={inset}
      className={cn(itemClass, "pr-[38px]", className)}
      {...props}
    >
      <span className="pointer-events-none absolute right-[10px] grid size-[20px] place-items-center rounded-full bg-(--ca-tint)" data-slot="context-menu-radio-item-indicator">
        <ContextMenuPrimitive.RadioItemIndicator>
          <CheckIcon className="size-[12px] text-(--ca-tint-ink)" strokeWidth={2.2} />
        </ContextMenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  )
}

function ContextMenuSeparator({ className, ...props }: ContextMenuPrimitive.Separator.Props) {
  return <ContextMenuPrimitive.Separator data-slot="context-menu-separator" className={cn("my-[6px] h-px bg-border/80", className)} {...props} />
}

function ContextMenuShortcut({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <Kbd
      data-slot="context-menu-shortcut"
      className={cn("ml-auto group-data-highlighted/context-menu-item:bg-card", className)}
      {...props}
    />
  )
}

export {
  ContextMenu,
  ContextMenuPortal,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuLabel,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
}
