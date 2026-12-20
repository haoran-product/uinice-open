"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Tabs · Carbon Edge
 * Measured IBM Carbon v11 Tabs: default/line = 40px flush tabs with 2px bottom baseline and sliding 2px IBM Blue indicator; well = Carbon Contained Tabs (48px tall, stepped layer-hover fill, 2px IBM Blue top border on the active tab).
 *   <Tabs defaultValue="overview"><TabsList><TabsTrigger value="overview">Overview</TabsTrigger>…</TabsList>
 *   <TabsContent value="overview">…</TabsContent></Tabs>
 */
function Tabs({ className, orientation = "horizontal", ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={cn("group/tabs flex gap-4 data-[orientation=horizontal]:flex-col", className)}
      {...props}
    />
  )
}

const tabsListVariants = cva("group/tabs-list relative isolate flex w-fit max-w-full", {
  variants: {
    variant: {
      default:
        "gap-0 overflow-x-auto [scrollbar-width:none] group-data-[orientation=horizontal]/tabs:w-full group-data-[orientation=horizontal]/tabs:shadow-[inset_0_-2px_0_var(--ce-rule)] group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:shadow-[inset_-2px_0_0_var(--ce-rule)]",
      /** Alias of default, so shadcn's `variant="line"` keeps working. */
      line: "gap-0 overflow-x-auto [scrollbar-width:none] group-data-[orientation=horizontal]/tabs:w-full group-data-[orientation=horizontal]/tabs:shadow-[inset_0_-2px_0_var(--ce-rule)] group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:shadow-[inset_-2px_0_0_var(--ce-rule)]",
      well: "gap-px overflow-x-auto bg-(--ce-rule) [scrollbar-width:none] group-data-[orientation=vertical]/tabs:flex-col",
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
          "pointer-events-none absolute transition-[left,top,width,height] duration-150 ease-ce motion-reduce:transition-none",
          isWell
            ? "top-(--active-tab-top) left-(--active-tab-left) z-10 h-0.5 w-(--active-tab-width) bg-(--ce-brand)"
            : "rounded-none bg-(--ce-brand) group-data-[orientation=horizontal]/tabs:bottom-0 group-data-[orientation=horizontal]/tabs:left-(--active-tab-left) group-data-[orientation=horizontal]/tabs:h-0.5 group-data-[orientation=horizontal]/tabs:w-(--active-tab-width) group-data-[orientation=vertical]/tabs:top-(--active-tab-top) group-data-[orientation=vertical]/tabs:right-0 group-data-[orientation=vertical]/tabs:h-(--active-tab-height) group-data-[orientation=vertical]/tabs:w-0.5"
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
        "ce-focus ce-motion inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-none text-[14px] leading-[18px] font-normal tracking-[0.16px] whitespace-nowrap text-(--ce-ink-secondary) outline-none select-none hover:text-foreground disabled:pointer-events-none disabled:opacity-40 data-active:font-semibold data-active:text-foreground data-disabled:pointer-events-none data-disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4",
        // Carbon Line Tab (40px, 16px horizontal pad)
        "group-data-[variant=line]/tabs-list:h-(--ce-ctl-md) group-data-[variant=line]/tabs-list:px-4 group-data-[variant=line]/tabs-list:hover:shadow-[inset_0_-2px_0_var(--ce-rule-strong)] group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:justify-start",
        // Carbon Contained Tab (48px, gray-20 inactive → layer-01 active)
        "group-data-[variant=well]/tabs-list:h-(--ce-ctl-lg) group-data-[variant=well]/tabs-list:bg-(--ce-layer-hover) group-data-[variant=well]/tabs-list:px-4 group-data-[variant=well]/tabs-list:data-active:bg-(--ce-layer-01)",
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
      className={cn("ce-focus flex-1 text-[14px] leading-[20px] tracking-[0.16px] outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
