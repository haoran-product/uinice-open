"use client"

import * as React from "react"
import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu"
import { CheckIcon, ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Kbd } from "@/components/helve/kbd"

/**
 * ContextMenu · Helve Foundry
 * Right-click 2px carbon-crowned Swiss specimen menu (.ha-menu-panel, 1px carbon frame, --ha-float shadow):
 * 35px square-cut rows reversing solid carbon with cadmium yellow icons on highlight, bracketed mono section heads,
 * and square cadmium radio blocks.
 */
const ctxPanelClass =
  "ha-menu-panel z-50 max-h-(--available-height) w-max min-w-[200px] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-(--ha-ctl-r) border border-(--ha-ink-line) bg-popover p-[6px] text-[14px] text-popover-foreground shadow-(--ha-float) transition-[opacity,scale] duration-(--ha-quick) ease-ha outline-none data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-instant:transition-none data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none"

const ctxRowClass =
  "group/context-menu-item relative flex min-h-(--ha-ctl-sm) cursor-pointer items-center gap-[10px] rounded-(--ha-ctl-r) px-[12px] py-[7px] text-[14px] leading-none text-foreground outline-none select-none transition-colors duration-(--ha-quick) ease-ha data-disabled:pointer-events-none data-disabled:opacity-40 data-highlighted:bg-(--ha-tray) data-highlighted:text-foreground data-inset:pl-[34px] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[15px] [&_svg:not([class*='text-'])]:text-(--ha-dim) data-highlighted:[&_svg:not([class*='text-'])]:text-primary"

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
}: ContextMenuPrimitive.Popup.Props & Pick<ContextMenuPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Positioner className="isolate z-50 outline-none" align={align} alignOffset={alignOffset} side={side} sideOffset={sideOffset}>
        <ContextMenuPrimitive.Popup data-slot="context-menu-content" className={cn(ctxPanelClass, className)} {...props} />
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
      className={cn(
        "ha-meta px-[12px] pt-[8px] pb-[4px] font-ha-mono text-[10px] text-(--ha-dim) data-inset:pl-[34px]",
        className
      )}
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
        ctxRowClass,
        "data-[variant=destructive]:text-destructive data-[variant=destructive]:data-highlighted:bg-(--ha-err-fill) data-[variant=destructive]:data-highlighted:text-white data-[variant=destructive]:*:[svg]:text-destructive! data-[variant=destructive]:data-highlighted:*:[svg]:text-white!",
        className
      )}
      {...props}
    />
  )
}

function ContextMenuSub({ ...props }: ContextMenuPrimitive.SubmenuRoot.Props) {
  return <ContextMenuPrimitive.SubmenuRoot data-slot="context-menu-sub" {...props} />
}

function ContextMenuSubTrigger({ className, inset, children, ...props }: ContextMenuPrimitive.SubmenuTrigger.Props & { inset?: boolean }) {
  return (
    <ContextMenuPrimitive.SubmenuTrigger
      data-slot="context-menu-sub-trigger"
      data-inset={inset}
      className={cn(ctxRowClass, "data-popup-open:bg-(--ha-tray) data-popup-open:text-foreground", className)}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto size-[14px]" />
    </ContextMenuPrimitive.SubmenuTrigger>
  )
}

function ContextMenuSubContent({
  align = "start",
  alignOffset = -4,
  side = "right",
  sideOffset = 4,
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuContent>) {
  return (
    <ContextMenuContent
      data-slot="context-menu-sub-content"
      className={cn("min-w-[168px]", className)}
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  )
}

function ContextMenuCheckboxItem({ className, children, checked, inset, ...props }: ContextMenuPrimitive.CheckboxItem.Props & { inset?: boolean }) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      data-slot="context-menu-checkbox-item"
      data-inset={inset}
      className={cn(ctxRowClass, "pr-[34px]", className)}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute right-[12px] grid place-items-center" data-slot="context-menu-checkbox-item-indicator">
        <ContextMenuPrimitive.CheckboxItemIndicator>
          <CheckIcon className="size-[14px] text-primary" strokeWidth={2.5} />
        </ContextMenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  )
}

function ContextMenuRadioGroup({ ...props }: ContextMenuPrimitive.RadioGroup.Props) {
  return <ContextMenuPrimitive.RadioGroup data-slot="context-menu-radio-group" {...props} />
}

function ContextMenuRadioItem({ className, children, inset, ...props }: ContextMenuPrimitive.RadioItem.Props & { inset?: boolean }) {
  return (
    <ContextMenuPrimitive.RadioItem
      data-slot="context-menu-radio-item"
      data-inset={inset}
      className={cn(ctxRowClass, "pr-[34px]", className)}
      {...props}
    >
      <span className="pointer-events-none absolute right-[12px] grid place-items-center" data-slot="context-menu-radio-item-indicator">
        <ContextMenuPrimitive.RadioItemIndicator>
          <i aria-hidden className="block size-[7px] rounded-(--ha-ctl-r) bg-primary" />
        </ContextMenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  )
}

function ContextMenuSeparator({ className, ...props }: ContextMenuPrimitive.Separator.Props) {
  return <ContextMenuPrimitive.Separator data-slot="context-menu-separator" className={cn("my-[5px] h-px bg-(--ha-hair)", className)} {...props} />
}

function ContextMenuShortcut({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <Kbd
      data-slot="context-menu-shortcut"
      className={cn(
        "ml-auto group-data-highlighted/context-menu-item:border-background/30 group-data-highlighted/context-menu-item:bg-background/15 group-data-highlighted/context-menu-item:text-background",
        className
      )}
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
