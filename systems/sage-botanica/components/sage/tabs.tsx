"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Tabs · Sage Botanica
 * default / line = Sage Botanica category tabs (Indoor / Flower / Green): 14px medium mist labels, active turns 14px semibold
 * deep sage with a flush-left 32×2px botanical stem bar underneath (zero full-width border rule).
 * well = 14px tonal dew rail with a sliding solid herbal sage pill indicator.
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

const tabsListVariants = cva("group/tabs-list relative isolate flex w-fit max-w-full", {
  variants: {
    variant: {
      default:
        "gap-[26px] overflow-x-auto [scrollbar-width:none] group-data-[orientation=horizontal]/tabs:w-full group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:gap-[8px]",
      /** Alias of default, so shadcn's `variant="line"` keeps working. */
      line: "gap-[26px] overflow-x-auto [scrollbar-width:none] group-data-[orientation=horizontal]/tabs:w-full group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:gap-[8px]",
      well: "gap-[4px] overflow-x-auto rounded-[14px] bg-(--sb-leaf) p-[4px] [scrollbar-width:none] group-data-[orientation=vertical]/tabs:flex-col",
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
          "pointer-events-none absolute transition-[left,top,width,height] duration-[220ms] ease-(--sb-ease) motion-reduce:transition-none",
          isWell
            ? "top-(--active-tab-top) left-(--active-tab-left) -z-10 h-(--active-tab-height) w-(--active-tab-width) rounded-[10px] bg-primary"
            : "group-data-[orientation=horizontal]/tabs:bottom-0 group-data-[orientation=horizontal]/tabs:left-(--active-tab-left) group-data-[orientation=horizontal]/tabs:h-[2px] group-data-[orientation=horizontal]/tabs:w-[min(32px,var(--active-tab-width))] group-data-[orientation=horizontal]/tabs:rounded-full group-data-[orientation=horizontal]/tabs:bg-primary group-data-[orientation=vertical]/tabs:top-(--active-tab-top) group-data-[orientation=vertical]/tabs:left-0 group-data-[orientation=vertical]/tabs:-z-10 group-data-[orientation=vertical]/tabs:h-(--active-tab-height) group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:rounded-[10px] group-data-[orientation=vertical]/tabs:border group-data-[orientation=vertical]/tabs:border-(--sb-scoop) group-data-[orientation=vertical]/tabs:bg-(--sb-leaf)"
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
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-[8px] text-[14px] leading-none font-medium whitespace-nowrap text-(--sb-mist) transition-colors duration-[180ms] ease-(--sb-ease) outline-none select-none hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-45 data-disabled:pointer-events-none data-disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]",
        "group-data-[variant=line]/tabs-list:pb-[9px] group-data-[variant=line]/tabs-list:data-active:font-semibold group-data-[variant=line]/tabs-list:data-active:text-(--sb-brand-text) group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:justify-start group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:rounded-[10px] group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:px-[12px] group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:py-[8px]",
        "group-data-[variant=well]/tabs-list:h-[34px] group-data-[variant=well]/tabs-list:rounded-[10px] group-data-[variant=well]/tabs-list:px-[14px] group-data-[variant=well]/tabs-list:text-[13px] group-data-[variant=well]/tabs-list:data-active:font-semibold group-data-[variant=well]/tabs-list:data-active:text-primary-foreground",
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
      className={cn("flex-1 rounded-[14px] text-[14px] outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
