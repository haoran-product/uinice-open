"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Select · Cerulean Air
 * 40px full-pill .ca-capsule trigger with a 24px circular --ca-sunken chevron well (sm 34px);
 * opens a 24px .ca-float popover menu (p 10px) with 40px 14px-rounded rows where the chosen row shifts
 * into sky-tint (--ca-tint / --ca-tint-ink) with a 20px circular check orb.
 */
const Select = SelectPrimitive.Root

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return <SelectPrimitive.Group data-slot="select-group" className={cn("scroll-my-[6px]", className)} {...props} />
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
        "ca-capsule flex w-full min-w-0 cursor-pointer items-center justify-between gap-[8px] rounded-full pr-[8px] pl-[16px] text-[14px] whitespace-nowrap text-foreground outline-none select-none focus-visible:border-ring focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-45 aria-invalid:border-destructive data-placeholder:text-(--ca-muted-2) data-popup-open:border-ring data-[size=default]:h-[40px] data-[size=sm]:h-[34px] data-[size=sm]:pr-[6px] data-[size=sm]:pl-[14px] data-[size=sm]:text-[13px] *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-[8px] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.35]",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={
          <span className="grid size-[24px] shrink-0 place-items-center rounded-full bg-(--ca-sunken) text-muted-foreground transition-transform duration-200 ease-ca in-data-popup-open:rotate-180 motion-reduce:transition-none">
            <ChevronDownIcon className="size-[14px]" />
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
  sideOffset = 8,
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
            "ca-float relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-[184px] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-[24px] p-[10px] text-[13px] outline-none transition-[opacity,scale] duration-200 ease-ca data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-starting-style:scale-[0.97] data-starting-style:opacity-0 data-[align-trigger=true]:transition-none motion-reduce:transition-none",
            className
          )}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List className="grid gap-[3px]">{children}</SelectPrimitive.List>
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
      className={cn("ca-micro px-[12px] pt-[8px] pb-[4px] uppercase", className)}
      {...props}
    />
  )
}

function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex h-[40px] w-full cursor-pointer items-center gap-[8px] rounded-[14px] pr-[38px] pl-[12px] text-[13px] font-normal outline-none select-none transition-colors duration-150 ease-ca data-disabled:pointer-events-none data-disabled:opacity-40 data-highlighted:bg-(--ca-sunken) data-highlighted:text-foreground data-[selected]:bg-(--ca-tint) data-[selected]:text-(--ca-tint-ink) data-[selected]:data-highlighted:bg-(--ca-tint-hover) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[15px]",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 items-center gap-[8px] whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={<span className="pointer-events-none absolute right-[10px] grid size-[20px] place-items-center rounded-full bg-card shadow-ca-soft" />}
      >
        <CheckIcon className="size-[12px] text-(--ca-tint-ink)" strokeWidth={2.2} />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none my-[6px] h-px bg-border/80", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-[4px] text-muted-foreground [&_svg:not([class*='size-'])]:size-[15px]",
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
        "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-[4px] text-muted-foreground [&_svg:not([class*='size-'])]:size-[15px]",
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
