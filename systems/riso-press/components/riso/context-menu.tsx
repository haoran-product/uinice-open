"use client"

import * as React from "react"
import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu"
import { CheckIcon, ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * ContextMenu · Riso Press
 * Right-click (or long-press) index slip, set like DropdownMenu: 2px ink frame, 3px blue plate, square cut,
 * full-bleed 34px rows on 1px hairline separators, highlighted row = reversed solid ink band with bold type and yellow icon, mono 9px shortcuts.
 * <ContextMenu><ContextMenuTrigger>Right-click a proof</ContextMenuTrigger><ContextMenuContent><ContextMenuItem>Copy ID<ContextMenuShortcut>⌘C</ContextMenuShortcut></ContextMenuItem></ContextMenuContent></ContextMenu>
 */
const popupClass =
  "dr-overlay z-50 max-h-(--available-height) w-max min-w-[200px] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-none py-[4px] text-[14px] leading-[1.5] outline-none duration-(--dr-quick) data-ending-style:opacity-0 data-instant:duration-0 data-starting-style:opacity-0 motion-safe:transition-opacity"

const itemClass =
  "group/context-menu-item relative flex min-h-(--dr-row-h) cursor-pointer items-center gap-[10px] px-[14px] outline-none select-none data-disabled:pointer-events-none data-disabled:text-faint data-highlighted:bg-foreground data-highlighted:font-bold data-highlighted:text-background data-highlighted:[&_svg]:text-(--dr-ink-yellow) data-inset:ps-[38px] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[14px]"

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
  alignOffset = 4,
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
      className={cn("dr-label px-[14px] pt-[10px] pb-[4px] text-(--dr-ink-blue) data-inset:ps-[38px]", className)}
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
        "data-[variant=destructive]:text-destructive data-[variant=destructive]:data-highlighted:bg-destructive data-[variant=destructive]:data-highlighted:font-bold data-[variant=destructive]:data-highlighted:text-background data-[variant=destructive]:data-highlighted:[&_svg]:text-background",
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
      className={cn(itemClass, "data-popup-open:bg-foreground data-popup-open:text-background", className)}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ms-auto" strokeWidth={2.5} />
    </ContextMenuPrimitive.SubmenuTrigger>
  )
}

function ContextMenuSubContent({
  align = "start",
  alignOffset = -6,
  side = "right",
  sideOffset = 2,
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuContent>) {
  return (
    <ContextMenuContent
      data-slot="context-menu-sub-content"
      className={cn("min-w-[180px]", className)}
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
      className={cn(itemClass, "pe-[38px]", className)}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute end-[14px] grid place-items-center" data-slot="context-menu-checkbox-item-indicator">
        <ContextMenuPrimitive.CheckboxItemIndicator>
          <CheckIcon className="text-primary group-data-highlighted/context-menu-item:text-(--dr-ink-yellow)" strokeWidth={3} />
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
      className={cn(itemClass, "pe-[38px]", className)}
      {...props}
    >
      <span className="pointer-events-none absolute end-[14px] grid place-items-center" data-slot="context-menu-radio-item-indicator">
        <ContextMenuPrimitive.RadioItemIndicator className="block size-[7px] rounded-full bg-primary group-data-highlighted/context-menu-item:bg-(--dr-ink-yellow)" />
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  )
}

function ContextMenuSeparator({ className, ...props }: ContextMenuPrimitive.Separator.Props) {
  return <ContextMenuPrimitive.Separator data-slot="context-menu-separator" className={cn("my-[4px] h-px bg-foreground/40", className)} {...props} />
}

function ContextMenuShortcut({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="context-menu-shortcut"
      className={cn("ms-auto ps-[18px] font-dr-mono text-[9px] font-bold tracking-[0.18em] text-muted-foreground uppercase group-data-highlighted/context-menu-item:text-background", className)}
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
