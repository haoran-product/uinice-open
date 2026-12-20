"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Tabs · Riso Press
 * default/line = a running head: 11px mono +18% caps sitting on a 1px 40% hairline, the active item underscored
 * by a 3px drum-1 rule that slides. well = a printed tab row in a 2px ink frame, 1px rules between cells, active cell solid ink.
 * <Tabs defaultValue="a"><TabsList><TabsTrigger value="a">Front</TabsTrigger></TabsList><TabsContent value="a">…</TabsContent></Tabs>
 */
function Tabs({ className, orientation = "horizontal", ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={cn("group/tabs flex gap-[18px] data-[orientation=horizontal]:flex-col", className)}
      {...props}
    />
  )
}

const runningHead =
  "gap-[18px] overflow-x-auto [scrollbar-width:none] group-data-[orientation=horizontal]/tabs:w-full group-data-[orientation=horizontal]/tabs:border-b group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:gap-0 group-data-[orientation=vertical]/tabs:border-r border-foreground/40"

const tabsListVariants = cva("group/tabs-list relative flex w-fit max-w-full", {
  variants: {
    variant: {
      default: runningHead,
      line: runningHead,
      well: "divide-foreground/40 border-2 border-(--dr-rule) group-data-[orientation=horizontal]/tabs:divide-x group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:divide-y",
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
      {isWell ? null : (
        <TabsPrimitive.Indicator
          data-slot="tabs-indicator"
          renderBeforeHydration
          className="pointer-events-none absolute bg-primary transition-[left,top,width,height] duration-(--dr-medium) ease-dr-move group-data-[orientation=horizontal]/tabs:bottom-0 group-data-[orientation=horizontal]/tabs:left-(--active-tab-left) group-data-[orientation=horizontal]/tabs:h-[3px] group-data-[orientation=horizontal]/tabs:w-(--active-tab-width) group-data-[orientation=vertical]/tabs:top-(--active-tab-top) group-data-[orientation=vertical]/tabs:right-0 group-data-[orientation=vertical]/tabs:h-(--active-tab-height) group-data-[orientation=vertical]/tabs:w-[3px] motion-reduce:transition-none"
        />
      )}
    </TabsPrimitive.List>
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center gap-[6px] font-dr-mono text-[11px] leading-none font-bold tracking-[0.18em] whitespace-nowrap text-muted-foreground uppercase outline-none select-none hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--dr-ink-blue) data-active:text-foreground data-disabled:pointer-events-none data-disabled:opacity-40 [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[12px]",
        "group-data-[variant=line]/tabs-list:h-(--dr-ctl-h) group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:h-(--dr-row-h) group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:pr-[18px]",
        "group-data-[variant=well]/tabs-list:h-(--dr-row-h) group-data-[variant=well]/tabs-list:px-[14px] group-data-[variant=well]/tabs-list:data-active:bg-foreground group-data-[variant=well]/tabs-list:data-active:text-background",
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
      className={cn("flex-1 text-[14px] leading-[1.5] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue)", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
