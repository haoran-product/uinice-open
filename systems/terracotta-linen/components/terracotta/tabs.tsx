"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Tabs · Terracotta Linen
 * default / line = 0.5px translucent-ink base rule with a crisp 2px terracotta sliding bar and 14px secondary-ink labels
 * turning semibold foreground when active.
 * well = 34px warm linen tray bounded by a 0.5px hairline; active tab sits on a flat card chip with a 0.5px 30%-ink hairline.
 */
function Tabs({ className, orientation = "horizontal", ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={cn("group/tabs flex gap-[16px] data-[orientation=horizontal]:flex-col", className)}
      {...props}
    />
  )
}

const tabsListVariants = cva("group/tabs-list relative isolate flex w-fit max-w-full", {
  variants: {
    variant: {
      default:
        "gap-[20px] overflow-x-auto [scrollbar-width:none] group-data-[orientation=horizontal]/tabs:w-full group-data-[orientation=horizontal]/tabs:border-b-(length:--tl-hair-w) group-data-[orientation=horizontal]/tabs:border-(--tl-hair) group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:gap-[4px] group-data-[orientation=vertical]/tabs:border-r-[0.5px] group-data-[orientation=vertical]/tabs:border-(--tl-hair)",
      /** Alias of default, so shadcn's `variant="line"` keeps working. */
      line: "gap-[20px] overflow-x-auto [scrollbar-width:none] group-data-[orientation=horizontal]/tabs:w-full group-data-[orientation=horizontal]/tabs:border-b-(length:--tl-hair-w) group-data-[orientation=horizontal]/tabs:border-(--tl-hair) group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:gap-[4px] group-data-[orientation=vertical]/tabs:border-r-[0.5px] group-data-[orientation=vertical]/tabs:border-(--tl-hair)",
      well: "inline-flex items-center gap-[2px] rounded-[8px] border-(length:--tl-hair-w) border-(--tl-hair) bg-(--tl-linen) p-[3px] overflow-x-auto [scrollbar-width:none] group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:rounded-[10px]",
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
          "pointer-events-none absolute transition-[left,top,width,height] duration-200 ease-(--tl-ease) motion-reduce:transition-none",
          isWell
            ? "top-(--active-tab-top) left-(--active-tab-left) -z-10 h-(--active-tab-height) w-(--active-tab-width) rounded-[6px] border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-card"
            : "bg-primary group-data-[orientation=horizontal]/tabs:-bottom-[0.5px] group-data-[orientation=horizontal]/tabs:left-(--active-tab-left) group-data-[orientation=horizontal]/tabs:h-[2px] group-data-[orientation=horizontal]/tabs:w-(--active-tab-width) group-data-[orientation=vertical]/tabs:top-(--active-tab-top) group-data-[orientation=vertical]/tabs:-right-[0.5px] group-data-[orientation=vertical]/tabs:h-(--active-tab-height) group-data-[orientation=vertical]/tabs:w-[2px]"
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
        "tl-focus inline-flex shrink-0 cursor-pointer items-center justify-center gap-(--tl-gap-xs) text-(length:--tl-text-body) leading-(--tl-leading) font-medium whitespace-nowrap text-(--tl-ink-2) transition-colors outline-none select-none hover:text-foreground disabled:pointer-events-none disabled:opacity-45 data-active:font-semibold data-active:text-foreground data-disabled:pointer-events-none data-disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]",
        "group-data-[variant=line]/tabs-list:rounded-[4px] group-data-[variant=line]/tabs-list:py-[10px] group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:justify-start group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:py-(--tl-py-sm) group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:pr-[16px]",
        "group-data-[variant=well]/tabs-list:h-(--tl-h-sm) group-data-[variant=well]/tabs-list:rounded-[6px] group-data-[variant=well]/tabs-list:px-(--tl-px-md) group-data-[variant=well]/tabs-list:text-(length:--tl-text-xs)",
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
      className={cn("tl-focus flex-1 rounded-[8px] text-(length:--tl-text-body) leading-(--tl-leading) outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
