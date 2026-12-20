"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Select · Terracotta Linen
 * Trigger matches warm-linen TextInput: 32px default (28px sm) tall, 8px radius, 0.5px 30%-ink hairline, zero shadow,
 * 12px horizontal padding, and 1.5-stroke chevron. The menu floats in a 12px popover with a 0.5px hairline and measured
 * 0 2px 8px shadow; 32px rows highlight in warm stone and mark the chosen item with parchment fill and terracotta check.
 */
const Select = SelectPrimitive.Root

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return <SelectPrimitive.Group data-slot="select-group" className={cn("scroll-my-[4px]", className)} {...props} />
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
        "tl-focus flex w-full min-w-0 cursor-pointer items-center justify-between gap-(--tl-gap-sm) rounded-(--tl-r-ctrl) border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-card px-(--tl-px-md) text-(length:--tl-text-body) leading-(--tl-leading) whitespace-nowrap text-foreground transition-[border-color] duration-(--tl-quick) ease-(--tl-ease) outline-none select-none hover:border-(--tl-hair-strong) disabled:cursor-not-allowed disabled:opacity-45 aria-invalid:border-(--tl-danger-border) data-placeholder:text-(--tl-ink-3) data-popup-open:border-(--tl-hair-strong) data-[size=default]:h-(--tl-h-md) data-[size=sm]:h-(--tl-h-sm) data-[size=sm]:rounded-(--tl-r-tag) data-[size=sm]:px-(--tl-pad-ctrl) data-[size=sm]:text-(length:--tl-text-xs) *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-(--tl-gap-sm) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon className="pointer-events-none size-[16px] text-(--tl-ink-3) transition-transform duration-(--tl-quick) in-data-popup-open:rotate-180 motion-reduce:transition-none" />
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
            "relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-[168px] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-(--tl-r-menu) border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-popover p-[6px] text-(length:--tl-text-body) leading-(--tl-leading) text-popover-foreground shadow-tl-float outline-none transition-[opacity,scale] duration-(--tl-quick) ease-(--tl-ease) data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 data-[align-trigger=true]:transition-none motion-reduce:transition-none",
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
      className={cn("px-(--tl-pad-ctrl) pt-[6px] pb-[4px] text-(length:--tl-text-xs) leading-(--tl-leading) font-semibold text-(--tl-ink-3)", className)}
      {...props}
    />
  )
}

function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex min-h-(--tl-h-md) w-full cursor-pointer items-center gap-(--tl-gap-sm) rounded-(--tl-r-ctrl) py-(--tl-py-sm) pr-[32px] pl-[10px] text-(length:--tl-text-body) leading-(--tl-leading) text-foreground outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-45 data-highlighted:bg-(--tl-stone) data-[selected]:bg-(--tl-parchment) data-[selected]:font-medium data-[selected]:data-highlighted:bg-(--tl-stone) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 items-center gap-(--tl-gap-sm) whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={<span className="pointer-events-none absolute right-[10px] flex size-[16px] items-center justify-center" />}
      >
        <CheckIcon className="size-[14px] text-primary" strokeWidth={2} />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none my-[4px] h-[0.5px] bg-(--tl-hair)", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-(--tl-py-xs) text-(--tl-ink-3) [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]",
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
        "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-(--tl-py-xs) text-(--tl-ink-3) [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]",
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
