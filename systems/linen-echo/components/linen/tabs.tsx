"use client"

/**
 * Tabs · Linen Echo
 * Signature 42px ink-underlined text tabs (1.5px near-black active underline over a 7.5% hairline
 * rail) matching the inspector Settings / History switcher, plus an optional compact segmented track.
 */

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        "group/tabs flex gap-[14px] data-[orientation=horizontal]:flex-col data-[orientation=vertical]:flex-row",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list relative inline-flex items-center select-none group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:items-stretch",
  {
    variants: {
      variant: {
        default: "w-full gap-[20px] border-b border-(--le-hair) bg-transparent p-0",
        line: "w-full gap-[20px] border-b border-(--le-hair) bg-transparent p-0",
        segmented: "le-seg-track w-fit",
        lg: "le-seg-track w-fit rounded-[10px] p-[3px]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function TabsList({
  className,
  variant = "default",
  children,
  ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    >
      {children}
    </TabsPrimitive.List>
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "le-focus inline-flex cursor-pointer items-center justify-center gap-[6px] font-le-sans text-[14px] leading-[20px] font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow] duration-[75ms] ease-(--le-ease) disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-[14px] [&_svg]:shrink-0",
        "group-data-[variant=default]/tabs-list:-mb-[1px] group-data-[variant=default]/tabs-list:h-[42px] group-data-[variant=default]/tabs-list:border-b-[1.5px] group-data-[variant=default]/tabs-list:border-transparent group-data-[variant=default]/tabs-list:px-0 group-data-[variant=default]/tabs-list:text-(--le-muted) group-data-[variant=default]/tabs-list:hover:text-foreground group-data-[variant=default]/tabs-list:data-active:border-(--le-tab-ink) group-data-[variant=default]/tabs-list:data-active:text-foreground",
        "group-data-[variant=line]/tabs-list:-mb-[1px] group-data-[variant=line]/tabs-list:h-[42px] group-data-[variant=line]/tabs-list:border-b-[1.5px] group-data-[variant=line]/tabs-list:border-transparent group-data-[variant=line]/tabs-list:px-0 group-data-[variant=line]/tabs-list:text-(--le-muted) group-data-[variant=line]/tabs-list:hover:text-foreground group-data-[variant=line]/tabs-list:data-active:border-(--le-tab-ink) group-data-[variant=line]/tabs-list:data-active:text-foreground",
        "group-data-[variant=segmented]/tabs-list:h-[28px] group-data-[variant=segmented]/tabs-list:rounded-[7px] group-data-[variant=segmented]/tabs-list:px-[10px] group-data-[variant=segmented]/tabs-list:text-[13px] group-data-[variant=segmented]/tabs-list:text-(--le-muted) group-data-[variant=segmented]/tabs-list:data-active:bg-card group-data-[variant=segmented]/tabs-list:data-active:text-foreground group-data-[variant=segmented]/tabs-list:data-active:shadow-(--le-shadow-tile)",
        "group-data-[variant=lg]/tabs-list:h-[32px] group-data-[variant=lg]/tabs-list:rounded-[8px] group-data-[variant=lg]/tabs-list:px-[12px] group-data-[variant=lg]/tabs-list:text-[13px] group-data-[variant=lg]/tabs-list:text-(--le-muted) group-data-[variant=lg]/tabs-list:data-active:bg-card group-data-[variant=lg]/tabs-list:data-active:text-foreground group-data-[variant=lg]/tabs-list:data-active:shadow-(--le-shadow-tile)",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
