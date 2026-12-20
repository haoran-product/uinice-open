"use client"

import * as React from "react"
import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu"
import { CheckIcon, ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Kbd } from "@/components/helios/kbd"

/**
 * ContextMenu · Helios HUD
 * Right-click tactical command menu on --popover with a 1.5px frame, corner brackets (.hh-brackets),
 * hard offset shadow (shadow-hh-overlay), 34px mono uppercase rows, // group labels, and full-frame highlight locks.
 * Usage: <ContextMenu><ContextMenuTrigger>Right-click row</ContextMenuTrigger><ContextMenuContent>…</ContextMenuContent></ContextMenu>
 */
const popupClass =
  "hh-brackets z-50 max-h-(--available-height) w-max min-w-[184px] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-popover p-(--hh-gap-led) font-hh-mono text-hh-ctl text-popover-foreground shadow-hh-overlay transition-[opacity,scale] duration-(--hh-quick) ease-hh outline-none data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-instant:transition-none data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none"

const itemClass =
  "group/context-menu-item relative flex min-h-(--hh-ctl) cursor-pointer items-center gap-(--hh-gap-led) rounded-none px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-ctl font-medium tracking-[0.05em] uppercase outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-40 data-highlighted:bg-soft data-highlighted:font-bold data-highlighted:text-soft-foreground data-highlighted:shadow-[inset_0_0_0_var(--hh-frame)_var(--primary)] data-inset:pl-[34px] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5 [&_svg:not([class*='text-'])]:text-muted-foreground data-highlighted:[&_svg:not([class*='text-'])]:text-brand"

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
      className={cn(
        "px-(--hh-pad-chip) pt-(--hh-gap-led) pb-1 font-hh-mono text-hh-micro font-semibold tracking-[0.08em] uppercase text-faint before:mr-1 before:content-['//'] data-inset:pl-[34px]",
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
        itemClass,
        "data-[variant=destructive]:text-destructive data-[variant=destructive]:data-highlighted:bg-(--hh-danger-soft) data-[variant=destructive]:data-highlighted:text-destructive data-[variant=destructive]:data-highlighted:shadow-[inset_0_0_0_var(--hh-frame)_var(--destructive)] data-[variant=destructive]:*:[svg]:text-destructive!",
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
      className={cn(itemClass, "data-popup-open:hh-selected", className)}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto size-3.5" />
    </ContextMenuPrimitive.SubmenuTrigger>
  )
}

function ContextMenuSubContent({
  align = "start",
  alignOffset = -5,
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
      className={cn(itemClass, "pr-[34px]", className)}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute right-(--hh-pad-chip) flex items-center justify-center" data-slot="context-menu-checkbox-item-indicator">
        <ContextMenuPrimitive.CheckboxItemIndicator>
          <CheckIcon className="size-3.5 text-brand" strokeWidth={2.5} />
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
      className={cn(itemClass, "pr-[34px]", className)}
      {...props}
    >
      <span className="pointer-events-none absolute right-(--hh-pad-chip) flex items-center justify-center" data-slot="context-menu-radio-item-indicator">
        <ContextMenuPrimitive.RadioItemIndicator>
          <i aria-hidden className="hh-dot text-primary" />
        </ContextMenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  )
}

function ContextMenuSeparator({ className, ...props }: ContextMenuPrimitive.Separator.Props) {
  return <ContextMenuPrimitive.Separator data-slot="context-menu-separator" className={cn("my-(--hh-gap-led) h-(--hh-hair) bg-border", className)} {...props} />
}

/** Keyboard hint at the row's end, drawn as Kbd. */
function ContextMenuShortcut({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <Kbd
      data-slot="context-menu-shortcut"
      className={cn("ml-auto group-data-highlighted/context-menu-item:border-primary/60", className)}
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
