"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Select · Helios HUD
 * Tactical channel dropdown: 34px (--hh-ctl, sm 26px) 1.5px .hh-field trigger locking a full gold perimeter frame when open,
 * paired with an unclipped --popover bracketed popup (.hh-brackets, shadow-hh-overlay) and 34px mono items.
 * Usage: <Select defaultValue="ring0"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>…</SelectContent></Select>
 */
const Select = SelectPrimitive.Root

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return <SelectPrimitive.Group data-slot="select-group" className={cn("scroll-my-1", className)} {...props} />
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("flex min-w-0 flex-1 truncate text-left font-hh-mono text-hh-ctl tracking-[0.04em] uppercase", className)}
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
        "hh-field flex w-full min-w-0 cursor-pointer items-center justify-between gap-(--hh-gap-led) rounded-none border-(length:--hh-frame) border-input bg-card px-(--hh-pad-chip) font-hh-mono text-hh-ctl tracking-[0.04em] whitespace-nowrap uppercase outline-none select-none hover:border-muted-foreground focus-visible:border-primary focus-visible:shadow-[inset_0_0_0_1px_var(--primary)] disabled:cursor-not-allowed disabled:opacity-40 aria-invalid:border-destructive aria-invalid:bg-(--hh-danger-soft)/25 aria-invalid:shadow-[inset_0_0_0_1px_var(--destructive)] data-placeholder:text-faint data-popup-open:border-primary data-popup-open:shadow-[inset_0_0_0_1px_var(--primary)] data-[size=default]:h-(--hh-ctl) data-[size=sm]:h-(--hh-ctl-sm) data-[size=sm]:px-(--hh-gap-led) data-[size=sm]:text-hh-label *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-(--hh-gap-led) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon className="pointer-events-none size-3.5 text-(--hh-brand-text) transition-transform duration-(--hh-hover) in-data-popup-open:rotate-180 motion-reduce:transition-none" />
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
            "hh-brackets relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-[180px] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-popover p-(--hh-gap-led) font-hh-mono text-hh-ctl text-popover-foreground shadow-hh-overlay outline-none transition-[opacity,scale] duration-(--hh-quick) ease-hh data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 data-[align-trigger=true]:transition-none motion-reduce:transition-none",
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
      className={cn(
        "px-(--hh-pad-chip) pt-(--hh-gap-led) pb-1 font-hh-mono text-hh-micro font-semibold tracking-[0.08em] uppercase text-faint before:mr-1 before:content-['//']",
        className
      )}
      {...props}
    />
  )
}

function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex min-h-(--hh-ctl) w-full cursor-pointer items-center gap-(--hh-gap-led) rounded-none py-(--hh-gap-led) pr-[34px] pl-(--hh-pad-chip) font-hh-mono text-hh-ctl tracking-[0.04em] uppercase outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-40 data-highlighted:bg-surface-2 data-highlighted:text-foreground data-highlighted:shadow-[inset_0_0_0_1px_var(--primary)] data-[selected]:hh-selected [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 items-center gap-(--hh-gap-led) whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={<span className="pointer-events-none absolute right-(--hh-pad-chip) flex size-4 items-center justify-center" />}
      >
        <CheckIcon className="size-3.5 text-brand" strokeWidth={2.5} />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none my-(--hh-gap-led) h-(--hh-hair) bg-border", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 text-muted-foreground [&_svg:not([class*='size-'])]:size-3.5",
        className
      )}
      {...props}
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpArrow>
  )
}

function SelectScrollDownButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn(
        "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 text-muted-foreground [&_svg:not([class*='size-'])]:size-3.5",
        className
      )}
      {...props}
    >
      <ChevronDownIcon />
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
