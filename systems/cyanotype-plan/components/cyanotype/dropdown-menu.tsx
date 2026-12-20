"use client"

import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { CheckIcon, ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Kbd } from "@/components/cyanotype/kbd"

/**
 * DropdownMenu · Cyanotype Plan
 * Blueprint overlay command slip (.hb-overlay + 2px primary top channel bar): 36px rows (--hb-h-ind)
 * locking full-perimeter .hb-selected cyan on highlight,  .hb-coord section labels, 0.5px hairlines,
 * and circular cyan radio dots.
 *   <DropdownMenu><DropdownMenuTrigger render={<Button variant="secondary" size="sm" />}>Actions</DropdownMenuTrigger>
 *     <DropdownMenuContent><DropdownMenuItem>View</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
 */
const popupClass =
  "hb-overlay z-50 max-h-(--available-height) w-max min-w-[max(196px,var(--anchor-width))] origin-(--transform-origin) overflow-x-hidden overflow-y-auto border-t-2 border-t-primary p-[6px] font-hb-sans text-[13px] transition-[opacity,scale] duration-140 ease-(--hb-ease) outline-none data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-instant:transition-none data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none"

const itemClass =
  "group/dropdown-menu-item relative flex min-h-(--hb-h-ind) cursor-pointer items-center gap-[10px] rounded-(--hb-r-ctl) border border-transparent px-[10px] text-[13px] leading-[18px] outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-40 data-highlighted:border-primary data-highlighted:bg-(--hb-select) data-highlighted:font-semibold data-highlighted:text-(--hb-select-ink) data-inset:ps-[34px] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[15px] [&_svg:not([class*='text-'])]:text-(--hb-ink-dim) data-highlighted:[&_svg:not([class*='text-'])]:text-(--hb-brand)"

function DropdownMenu({ ...props }: MenuPrimitive.Root.Props) {
  return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}

function DropdownMenuPortal({ ...props }: MenuPrimitive.Portal.Props) {
  return <MenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />
}

function DropdownMenuTrigger({ ...props }: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />
}

function DropdownMenuContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 8,
  className,
  ...props
}: MenuPrimitive.Popup.Props & Pick<MenuPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        className="isolate z-50 outline-none"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
      >
        <MenuPrimitive.Popup data-slot="dropdown-menu-content" className={cn(popupClass, className)} {...props} />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

function DropdownMenuGroup({ ...props }: MenuPrimitive.Group.Props) {
  return <MenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: MenuPrimitive.GroupLabel.Props & {
  inset?: boolean
}) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn("hb-coord px-[10px] pt-[8px] pb-[4px] text-(--hb-ink-dim) data-inset:ps-[34px]", className)}
      {...props}
    />
  )
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: MenuPrimitive.Item.Props & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        itemClass,
        "data-[variant=destructive]:text-destructive data-[variant=destructive]:data-highlighted:border-destructive data-[variant=destructive]:data-highlighted:bg-(--hb-danger-bg) data-[variant=destructive]:data-highlighted:text-(--hb-danger-ink) data-[variant=destructive]:*:[svg]:text-destructive!",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuSub({ ...props }: MenuPrimitive.SubmenuRoot.Props) {
  return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props & {
  inset?: boolean
}) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(itemClass, "data-popup-open:border-primary data-popup-open:bg-(--hb-select)", className)}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ms-auto size-[14px]" />
    </MenuPrimitive.SubmenuTrigger>
  )
}

function DropdownMenuSubContent({
  align = "start",
  alignOffset = -6,
  side = "right",
  sideOffset = 6,
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuContent>) {
  return (
    <DropdownMenuContent
      data-slot="dropdown-menu-sub-content"
      className={cn("min-w-[168px]", className)}
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  )
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: MenuPrimitive.CheckboxItem.Props & {
  inset?: boolean
}) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset}
      className={cn(itemClass, "pe-[34px]", className)}
      checked={checked}
      {...props}
    >
      <span
        className="pointer-events-none absolute end-[10px] grid place-items-center"
        data-slot="dropdown-menu-checkbox-item-indicator"
      >
        <MenuPrimitive.CheckboxItemIndicator>
          <CheckIcon className="size-[14px] text-(--hb-brand)" strokeWidth={2.25} />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  )
}

function DropdownMenuRadioGroup({ ...props }: MenuPrimitive.RadioGroup.Props) {
  return <MenuPrimitive.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />
}

function DropdownMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: MenuPrimitive.RadioItem.Props & {
  inset?: boolean
}) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      className={cn(itemClass, "pe-[34px]", className)}
      {...props}
    >
      <span
        className="pointer-events-none absolute end-[12px] grid place-items-center"
        data-slot="dropdown-menu-radio-item-indicator"
      >
        <MenuPrimitive.RadioItemIndicator className="block size-[7px] rounded-full bg-primary" />
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  )
}

function DropdownMenuSeparator({ className, ...props }: MenuPrimitive.Separator.Props) {
  return <MenuPrimitive.Separator data-slot="dropdown-menu-separator" className={cn("my-[5px] border-t-[0.5px] border-(--hb-hair)", className)} {...props} />
}

function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <Kbd
      data-slot="dropdown-menu-shortcut"
      className={cn("ms-auto group-data-highlighted/dropdown-menu-item:border-primary/50 group-data-highlighted/dropdown-menu-item:bg-card", className)}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}
