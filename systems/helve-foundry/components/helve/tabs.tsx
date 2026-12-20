"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Tabs · Helve Foundry
 * default/line = calm 14px Swiss running tabs over a 1px neutral hairline rule with a crisp 1px solid carbon active bar
 * (zero bottom 2px colored stripes; vertical mode uses flat solid carbon selection with zero left bar).
 * well = flat .ha-index-bar framed well with a crisp carbon active tab plate.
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

const tabsListVariants = cva("group/tabs-list relative isolate flex w-fit max-w-full font-ha-sans", {
  variants: {
    variant: {
      default:
        "gap-[20px] overflow-x-auto font-ha-sans [scrollbar-width:none] group-data-[orientation=horizontal]/tabs:w-full group-data-[orientation=horizontal]/tabs:border-b group-data-[orientation=horizontal]/tabs:border-(--ha-hair) group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:gap-[2px] group-data-[orientation=vertical]/tabs:border-r group-data-[orientation=vertical]/tabs:border-(--ha-hair) group-data-[orientation=vertical]/tabs:pr-[8px]",
      /** Alias of default, so shadcn's `variant="line"` keeps working. */
      line: "gap-[20px] overflow-x-auto font-ha-sans [scrollbar-width:none] group-data-[orientation=horizontal]/tabs:w-full group-data-[orientation=horizontal]/tabs:border-b group-data-[orientation=horizontal]/tabs:border-(--ha-hair) group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:gap-[2px] group-data-[orientation=vertical]/tabs:border-r group-data-[orientation=vertical]/tabs:border-(--ha-hair) group-data-[orientation=vertical]/tabs:pr-[8px]",
      well: "ha-index-bar rounded-(--ha-ctl-r) border border-(--ha-hair) bg-(--ha-tray) p-[3px] group-data-[orientation=vertical]/tabs:flex-col",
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
          "pointer-events-none absolute transition-[left,top,width,height] duration-(--ha-medium) ease-(--ha-ease) motion-reduce:transition-none",
          isWell
            ? "top-(--active-tab-top) left-(--active-tab-left) -z-10 h-(--active-tab-height) w-(--active-tab-width) rounded-(--ha-ctl-r) bg-foreground"
            : "rounded-none bg-foreground group-data-[orientation=horizontal]/tabs:bottom-0 group-data-[orientation=horizontal]/tabs:left-(--active-tab-left) group-data-[orientation=horizontal]/tabs:h-[1.5px] group-data-[orientation=horizontal]/tabs:w-(--active-tab-width) group-data-[orientation=vertical]/tabs:hidden"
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
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-[8px] rounded-(--ha-ctl-r) text-[14px] leading-none font-medium whitespace-nowrap text-muted-foreground transition-colors duration-(--ha-quick) ease-(--ha-ease) outline-none select-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-40 data-disabled:pointer-events-none data-disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[15px]",
        // underline
        "group-data-[variant=line]/tabs-list:px-[2px] group-data-[variant=line]/tabs-list:py-[10px] group-data-[variant=line]/tabs-list:data-active:font-semibold group-data-[variant=line]/tabs-list:tracking-[-0.01em] group-data-[variant=line]/tabs-list:data-active:text-foreground",
        "group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:justify-start group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:px-[12px] group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:py-[8px] group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:data-active:bg-foreground group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:data-active:text-background",
        // well
        "group-data-[variant=well]/tabs-list:h-[28px] group-data-[variant=well]/tabs-list:font-medium group-data-[variant=well]/tabs-list:px-[12px] group-data-[variant=well]/tabs-list:font-ha-mono group-data-[variant=well]/tabs-list:text-[12px] group-data-[variant=well]/tabs-list:data-active:text-background",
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
      className={cn("flex-1 text-[14px] leading-[1.5] outline-none focus-visible:outline-2 focus-visible:outline-primary", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
