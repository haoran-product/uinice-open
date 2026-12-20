"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Tabs · Citron Block
 * Neo-brutal tab switch measured from the kit: `well` = 48px black-framed bar (.cb-frame) with a sliding
 * solid-citron 2px-bordered active slab; `default`/`line` = bold 14px tabs over a 2px black rule with a 4px citron bar.
 */
function Tabs({ className, orientation = "horizontal", ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={cn("group/tabs flex gap-[12px] data-[orientation=horizontal]:flex-col", className)}
      {...props}
    />
  )
}

const tabsListVariants = cva("group/tabs-list relative isolate flex w-fit max-w-full", {
  variants: {
    variant: {
      default:
        "gap-[20px] overflow-x-auto [scrollbar-width:none] group-data-[orientation=horizontal]/tabs:w-full group-data-[orientation=horizontal]/tabs:border-b-2 group-data-[orientation=horizontal]/tabs:border-border group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:gap-[4px] group-data-[orientation=vertical]/tabs:border-r-2 group-data-[orientation=vertical]/tabs:border-border",
      line:
        "gap-[20px] overflow-x-auto [scrollbar-width:none] group-data-[orientation=horizontal]/tabs:w-full group-data-[orientation=horizontal]/tabs:border-b-2 group-data-[orientation=horizontal]/tabs:border-border group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:gap-[4px] group-data-[orientation=vertical]/tabs:border-r-2 group-data-[orientation=vertical]/tabs:border-border",
      well: "cb-frame min-h-(--cb-head-h) items-center gap-[4px] bg-paper-alt px-[6px] py-[4px] shadow-cb-tight group-data-[orientation=vertical]/tabs:flex-col",
    },
  },
  defaultVariants: { variant: "default" },
})

function TabsList({
  className,
  variant = "default",
  children,
  ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  const isWell = variant === "well"
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={isWell ? "well" : "line"}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    >
      {children}
      <TabsPrimitive.Indicator
        data-slot="tabs-indicator"
        renderBeforeHydration
        className={cn(
          "pointer-events-none absolute transition-[left,top,width,height] duration-(--cb-quick) ease-cb motion-reduce:transition-none",
          isWell
            ? "top-(--active-tab-top) left-(--active-tab-left) -z-10 h-(--active-tab-height) w-(--active-tab-width) rounded-(--cb-radius) border-2 border-border bg-primary shadow-cb-tight"
            : "bg-primary group-data-[orientation=horizontal]/tabs:-bottom-[2px] group-data-[orientation=horizontal]/tabs:left-(--active-tab-left) group-data-[orientation=horizontal]/tabs:h-[4px] group-data-[orientation=horizontal]/tabs:w-(--active-tab-width) group-data-[orientation=horizontal]/tabs:border-t-2 group-data-[orientation=horizontal]/tabs:border-border group-data-[orientation=vertical]/tabs:top-(--active-tab-top) group-data-[orientation=vertical]/tabs:-right-[2px] group-data-[orientation=vertical]/tabs:h-(--active-tab-height) group-data-[orientation=vertical]/tabs:w-[4px]"
        )}
      />
    </TabsPrimitive.List>
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-[8px] text-[14px] leading-[20px] font-bold whitespace-nowrap text-ink-dim transition-colors outline-none select-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:pointer-events-none disabled:opacity-45 data-active:text-foreground data-disabled:pointer-events-none data-disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[2] [&_svg:not([class*='size-'])]:size-[16px]",
        "group-data-[variant=line]/tabs-list:rounded-(--cb-radius) group-data-[variant=line]/tabs-list:py-[10px] group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:justify-start group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:py-[8px] group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:pr-[16px]",
        "group-data-[variant=well]/tabs-list:h-(--cb-h-sm) group-data-[variant=well]/tabs-list:rounded-(--cb-radius) group-data-[variant=well]/tabs-list:px-[14px] group-data-[variant=well]/tabs-list:data-active:text-primary-foreground",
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
      className={cn("flex-1 rounded-(--cb-radius) text-[14px] leading-[20px] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
