"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Tabs · Cyanotype Plan
 * `default` / `line`: 0.5px architectural divider with  IBM Plex Mono triggers (.hb-coord) and a
 * sliding 2px primary blueprint channel bar.
 * `well`: recessed .hb-tray container with a primary-bordered card plate gliding beneath the active tab.
 *   <Tabs defaultValue="overview"><TabsList><TabsTrigger value="overview">Overview</TabsTrigger>…</TabsList>
 *   <TabsContent value="overview">…</TabsContent></Tabs>
 */
function Tabs({ className, orientation = "horizontal", ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={cn("group/tabs flex gap-(--hb-gap-node) data-[orientation=horizontal]:flex-col", className)}
      {...props}
    />
  )
}

const tabsListVariants = cva("group/tabs-list relative isolate flex w-fit max-w-full", {
  variants: {
    variant: {
      default:
        "gap-(--hb-gap-block) overflow-x-auto [scrollbar-width:none] group-data-[orientation=horizontal]/tabs:w-full group-data-[orientation=horizontal]/tabs:border-b-[0.5px] group-data-[orientation=horizontal]/tabs:border-(--hb-hair) group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:gap-[4px] group-data-[orientation=vertical]/tabs:border-e-[0.5px] group-data-[orientation=vertical]/tabs:border-(--hb-hair)",
      /** Alias of default, so shadcn's `variant="line"` keeps working. */
      line: "gap-(--hb-gap-block) overflow-x-auto [scrollbar-width:none] group-data-[orientation=horizontal]/tabs:w-full group-data-[orientation=horizontal]/tabs:border-b-[0.5px] group-data-[orientation=horizontal]/tabs:border-(--hb-hair) group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:gap-[4px] group-data-[orientation=vertical]/tabs:border-e-[0.5px] group-data-[orientation=vertical]/tabs:border-(--hb-hair)",
      well: "hb-tray group-data-[orientation=vertical]/tabs:flex-col",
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
          "pointer-events-none absolute transition-[left,top,width,height] duration-(--hb-medium) ease-(--hb-ease) motion-reduce:transition-none",
          isWell
            ? "hb-selected top-(--active-tab-top) start-(--active-tab-left) -z-10 h-(--active-tab-height) w-(--active-tab-width) rounded-(--hb-r-ctl) "
            : "bg-primary group-data-[orientation=horizontal]/tabs:bottom-0 group-data-[orientation=horizontal]/tabs:start-(--active-tab-left) group-data-[orientation=horizontal]/tabs:h-[2px] group-data-[orientation=horizontal]/tabs:w-(--active-tab-width) group-data-[orientation=vertical]/tabs:top-(--active-tab-top) group-data-[orientation=vertical]/tabs:end-0 group-data-[orientation=vertical]/tabs:h-(--active-tab-height) group-data-[orientation=vertical]/tabs:w-[2px]"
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
        "hb-press inline-flex shrink-0 cursor-pointer items-center justify-center gap-(--hb-gap-tight) whitespace-nowrap text-(--hb-ink-dim) transition-colors duration-(--hb-quick) ease-(--hb-ease) outline-none select-none hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-offset-[-1.5px] focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-45 data-active:text-(--hb-select-ink) data-disabled:pointer-events-none data-disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[14px]",
        "group-data-[variant=line]/tabs-list:hb-coord group-data-[variant=line]/tabs-list:rounded-(--hb-r-ctl) group-data-[variant=line]/tabs-list:py-[10px] group-data-[variant=line]/tabs-list:text-[11px] group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:justify-start group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:py-(--hb-gap-item) group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:pe-(--hb-pad-zone)",
        "group-data-[variant=well]/tabs-list:h-(--hb-h-sm) group-data-[variant=well]/tabs-list:rounded-(--hb-r-ctl) group-data-[variant=well]/tabs-list:px-(--hb-pad-btn) group-data-[variant=well]/tabs-list:font-hb-sans group-data-[variant=well]/tabs-list:text-[12px] group-data-[variant=well]/tabs-list:font-semibold group-data-[variant=well]/tabs-list:data-active:text-(--hb-brand-text)",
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
      className={cn("flex-1 rounded-(--hb-r-ctl) font-hb-sans text-[14px] outline-none focus-visible:outline-[1.5px] focus-visible:outline-primary", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
