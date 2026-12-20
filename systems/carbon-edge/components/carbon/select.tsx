"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Select · Carbon Edge
 * Measured IBM Carbon v11 Dropdown (.ce-field + .ce-float): 40px default / 32px sm bottom-bordered filled trigger (16px padding, 0px corners, 2px solid focus outline) opening a sharp 0px floating list with 40px rows and Blue 10 tinted highlight (.ce-nav-active) plus checkmark on the selected option.
 *   <Select items={regions} defaultValue="sg"><SelectTrigger><SelectValue placeholder="Region" /></SelectTrigger>
 *     <SelectContent><SelectItem value="sg">Singapore</SelectItem>…</SelectContent></Select>
 */
const Select = SelectPrimitive.Root

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return <SelectPrimitive.Group data-slot="select-group" className={cn("scroll-my-0", className)} {...props} />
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
        "ce-field flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 px-4 text-[14px] leading-[18px] font-normal tracking-[0.16px] whitespace-nowrap select-none disabled:cursor-not-allowed disabled:opacity-45 data-placeholder:text-(--ce-ink-placeholder) data-popup-open:outline-2 data-popup-open:-outline-offset-2 data-popup-open:outline-(--ce-focus) data-[size=default]:h-(--ce-ctl-md) data-[size=sm]:h-(--ce-ctl-sm) *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon className="pointer-events-none size-4 text-foreground transition-transform duration-110 ease-ce in-data-popup-open:rotate-180 motion-reduce:transition-none" />
        }
      />
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 0,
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
            "ce-float relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-44 origin-(--transform-origin) overflow-x-hidden overflow-y-auto py-0 text-[14px] leading-[18px] tracking-[0.16px] outline-none transition-opacity duration-110 ease-ce data-ending-style:opacity-0 data-starting-style:opacity-0 data-[align-trigger=true]:transition-none motion-reduce:transition-none",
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
      className={cn("ce-label border-b border-(--ce-rule) bg-(--ce-layer-01) px-4 py-2 text-(--ce-ink-helper)", className)}
      {...props}
    />
  )
}

function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "ce-motion relative flex h-(--ce-row-md) w-full cursor-pointer items-center gap-2 rounded-none border-b border-(--ce-rule)/60 px-4 pr-10 text-[14px] leading-[18px] font-normal tracking-[0.16px] text-foreground outline-none select-none last:border-b-0 data-disabled:pointer-events-none data-disabled:opacity-40 data-highlighted:bg-(--ce-layer-hover) data-[selected]:bg-(--ce-brand-tint) data-[selected]:font-semibold data-[selected]:text-(--ce-brand-text) data-[selected]:shadow-[inset_0_0_0_1px_var(--ce-brand-tint-border)] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 items-center gap-2 whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={<span className="pointer-events-none absolute right-4 flex size-4 items-center justify-center" />}
      >
        <CheckIcon className="size-4 text-(--ce-brand)" strokeWidth={2} />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none my-0 h-px bg-(--ce-rule)", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "top-0 z-10 flex w-full cursor-default items-center justify-center border-b border-(--ce-rule) bg-(--ce-layer-01) py-1 text-(--ce-ink-secondary) [&_svg:not([class*='size-'])]:size-4",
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
        "bottom-0 z-10 flex w-full cursor-default items-center justify-center border-t border-(--ce-rule) bg-(--ce-layer-01) py-1 text-(--ce-ink-secondary) [&_svg:not([class*='size-'])]:size-4",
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
