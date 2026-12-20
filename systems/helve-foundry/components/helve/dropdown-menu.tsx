"use client"

import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { CheckIcon, ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Kbd } from "@/components/helve/kbd"

/**
 * DropdownMenu · Helve Foundry
 * 2px carbon-crowned Swiss specimen popup (.ha-menu-panel, 1px carbon frame, --ha-float shadow): 35px square-cut
 * rows reversing solid carbon with cadmium yellow icons on highlight, IBM Plex Mono section labels,
 * and square carbon/cadmium radio & check indicators.
 */
const menuPanelClass =
  "ha-menu-panel z-50 max-h-(--available-height) w-max min-w-[max(200px,var(--anchor-width))] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-(--ha-ctl-r) border border-(--ha-ink-line) bg-popover p-[6px] text-[14px] text-popover-foreground shadow-(--ha-float) transition-[opacity,scale] duration-(--ha-quick) ease-ha outline-none data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-instant:transition-none data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none"

const menuRowClass =
  "group/dropdown-menu-item relative flex min-h-(--ha-ctl-sm) cursor-pointer items-center gap-[10px] rounded-(--ha-ctl-r) px-[12px] py-[7px] text-[14px] leading-none text-foreground outline-none select-none transition-colors duration-(--ha-quick) ease-ha data-disabled:pointer-events-none data-disabled:opacity-40 data-highlighted:bg-(--ha-tray) data-highlighted:text-foreground data-inset:pl-[34px] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[15px] [&_svg:not([class*='text-'])]:text-(--ha-dim) data-highlighted:[&_svg:not([class*='text-'])]:text-primary"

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
  sideOffset = 6,
  className,
  ...props
}: MenuPrimitive.Popup.Props & Pick<MenuPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner className="isolate z-50 outline-none" align={align} alignOffset={alignOffset} side={side} sideOffset={sideOffset}>
        <MenuPrimitive.Popup data-slot="dropdown-menu-content" className={cn(menuPanelClass, className)} {...props} />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

function DropdownMenuGroup({ ...props }: MenuPrimitive.Group.Props) {
  return <MenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
}

function DropdownMenuLabel({ className, inset, ...props }: MenuPrimitive.GroupLabel.Props & { inset?: boolean }) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        "ha-meta px-[12px] pt-[8px] pb-[4px] font-ha-mono text-[10px] text-(--ha-dim) data-inset:pl-[34px]",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: MenuPrimitive.Item.Props & { inset?: boolean; variant?: "default" | "destructive" }) {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        menuRowClass,
        "data-[variant=destructive]:text-destructive data-[variant=destructive]:data-highlighted:bg-(--ha-err-fill) data-[variant=destructive]:data-highlighted:text-white data-[variant=destructive]:*:[svg]:text-destructive! data-[variant=destructive]:data-highlighted:*:[svg]:text-white!",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuSub({ ...props }: MenuPrimitive.SubmenuRoot.Props) {
  return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />
}

function DropdownMenuSubTrigger({ className, inset, children, ...props }: MenuPrimitive.SubmenuTrigger.Props & { inset?: boolean }) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(menuRowClass, "data-popup-open:bg-(--ha-tray) data-popup-open:text-foreground", className)}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto size-[14px]" />
    </MenuPrimitive.SubmenuTrigger>
  )
}

function DropdownMenuSubContent({
  align = "start",
  alignOffset = -4,
  side = "right",
  sideOffset = 4,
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

function DropdownMenuCheckboxItem({ className, children, checked, inset, ...props }: MenuPrimitive.CheckboxItem.Props & { inset?: boolean }) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset}
      className={cn(menuRowClass, "pr-[34px]", className)}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute right-[12px] grid place-items-center" data-slot="dropdown-menu-checkbox-item-indicator">
        <MenuPrimitive.CheckboxItemIndicator>
          <CheckIcon className="size-[14px] text-primary" strokeWidth={2.5} />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  )
}

function DropdownMenuRadioGroup({ ...props }: MenuPrimitive.RadioGroup.Props) {
  return <MenuPrimitive.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />
}

function DropdownMenuRadioItem({ className, children, inset, ...props }: MenuPrimitive.RadioItem.Props & { inset?: boolean }) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      className={cn(menuRowClass, "pr-[34px]", className)}
      {...props}
    >
      <span className="pointer-events-none absolute right-[12px] grid place-items-center" data-slot="dropdown-menu-radio-item-indicator">
        <MenuPrimitive.RadioItemIndicator>
          <i aria-hidden className="block size-[7px] rounded-(--ha-ctl-r) bg-primary" />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  )
}

function DropdownMenuSeparator({ className, ...props }: MenuPrimitive.Separator.Props) {
  return <MenuPrimitive.Separator data-slot="dropdown-menu-separator" className={cn("my-[5px] h-px bg-(--ha-hair)", className)} {...props} />
}

function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <Kbd
      data-slot="dropdown-menu-shortcut"
      className={cn(
        "ml-auto group-data-highlighted/dropdown-menu-item:border-background/30 group-data-highlighted/dropdown-menu-item:bg-background/15 group-data-highlighted/dropdown-menu-item:text-background",
        className
      )}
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
