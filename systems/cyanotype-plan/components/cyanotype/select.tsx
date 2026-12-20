"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Select · Cyanotype Plan
 * Cyanotype Plan dropdown selector: 42px .hb-field trigger (30px sm, 4px radius) with recessed chevron
 * socket, floating 8px .hb-overlay panel with 2px primary top channel bar, and 36px option rows locking
 * full-perimeter .hb-selected cyan on selection.
 *   <Select items={regions} defaultValue="sg"><SelectTrigger><SelectValue placeholder="Region" /></SelectTrigger>
 *     <SelectContent><SelectItem value="sg">Singapore</SelectItem>…</SelectContent></Select>
 */
const Select = SelectPrimitive.Root

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return <SelectPrimitive.Group data-slot="select-group" className={cn("scroll-my-1", className)} {...props} />
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("flex min-w-0 flex-1 truncate text-start", className)}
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
        "hb-field hb-press flex w-full min-w-0 cursor-pointer items-center justify-between gap-(--hb-gap-item) pe-(--hb-gap-item) ps-(--hb-pad-btn) font-hb-sans text-[14px] leading-[20px] whitespace-nowrap text-foreground select-none disabled:cursor-not-allowed disabled:opacity-45 data-placeholder:font-hb-mono data-placeholder:text-[12px] data-placeholder:text-(--hb-ink-dim) data-popup-open:border-primary data-popup-open:outline-[1.5px] data-popup-open:outline-offset-0 data-popup-open:outline-primary data-[size=default]:h-(--hb-h-ctl) data-[size=sm]:h-(--hb-h-sm) data-[size=sm]:pe-[5px] data-[size=sm]:ps-(--hb-gap-item) data-[size=sm]:text-[12px] *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-(--hb-gap-item) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[14px]",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={
          <span className="hb-tool grid size-[24px] shrink-0 place-items-center bg-(--hb-well) text-(--hb-brand-text) in-data-[size=sm]:size-[20px]">
            <ChevronDownIcon className="transition-transform duration-(--hb-quick) ease-(--hb-ease) in-data-popup-open:rotate-180 motion-reduce:transition-none" />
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
            "hb-overlay hb-node relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-[180px] origin-(--transform-origin) overflow-x-hidden overflow-y-auto border-t-2 border-t-primary p-[6px] font-hb-sans text-[13px] outline-none transition-[opacity,scale] duration-(--hb-quick) ease-(--hb-ease) data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 data-[align-trigger=true]:transition-none motion-reduce:transition-none",
            className
          )}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List className="grid gap-[2px]">{children}</SelectPrimitive.List>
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
      className={cn("hb-coord hb-rule px-(--hb-gap-item) pt-(--hb-gap-item) pb-[4px] text-(--hb-ink-dim)", className)}
      {...props}
    />
  )
}

function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex min-h-(--hb-h-ind) w-full cursor-pointer items-center gap-(--hb-gap-item) rounded-(--hb-r-ctl) border border-transparent py-[6px] pe-[34px] ps-(--hb-gap-item) text-[13px] leading-[19px] outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-45 data-highlighted:border-(--hb-hair) data-highlighted:bg-(--hb-well) data-highlighted:text-foreground data-[selected]:hb-selected data-[selected]:data-highlighted:bg-(--hb-select-hover) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[15px]",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 items-center gap-[8px] whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={<span className="pointer-events-none absolute end-[10px] grid size-[16px] place-items-center" />}
      >
        <CheckIcon className="size-[14px] text-brand" strokeWidth={2.25} />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none my-[4px] border-t-[0.5px] border-(--hb-hair)", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-[4px] text-(--hb-ink-dim) [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[14px]",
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
        "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-[4px] text-(--hb-ink-dim) [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[14px]",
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
