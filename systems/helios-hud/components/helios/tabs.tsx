"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Tabs · Helios HUD
 * Channel switcher with mono uppercase 11px tabs, square corners and a 16px gap between strip and panel.
 * default / line: 34px tabs on a 1.5px base rule; a 3px primary rail slides under the active tab, which reads "[ TAB ]".
 * well: a framed 1.5px channel track of 26px cells split by 1px rules; the active cell fills solid gold (Relic 1M / 5M / 15M rail).
 * Vertical orientation moves the rule and rail to the right edge and left-aligns the labels.
 * Usage: <Tabs defaultValue="feed"><TabsList><TabsTrigger value="feed">Feed</TabsTrigger></TabsList><TabsContent value="feed">…</TabsContent></Tabs>
 */
function Tabs({ className, orientation = "horizontal", ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={cn("group/tabs flex gap-(--hh-gap-btn) data-[orientation=horizontal]:flex-col", className)}
      {...props}
    />
  )
}

const tabsListVariants = cva("group/tabs-list relative isolate flex w-fit max-w-full", {
  variants: {
    variant: {
      default:
        "overflow-x-auto [scrollbar-width:none] group-data-[orientation=horizontal]/tabs:w-full group-data-[orientation=horizontal]/tabs:border-b-(length:--hh-frame) group-data-[orientation=horizontal]/tabs:border-input group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:border-r-(length:--hh-frame) group-data-[orientation=vertical]/tabs:border-input",
      line: "overflow-x-auto [scrollbar-width:none] group-data-[orientation=horizontal]/tabs:w-full group-data-[orientation=horizontal]/tabs:border-b group-data-[orientation=horizontal]/tabs:border-border group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:border-r group-data-[orientation=vertical]/tabs:border-border",
      well: "border-(length:--hh-frame) border-input bg-(--hh-track) group-data-[orientation=vertical]/tabs:flex-col",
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
          "pointer-events-none absolute transition-[left,top,width,height] duration-(--hh-hover) ease-hh motion-reduce:transition-none",
          isWell
            ? "top-(--active-tab-top) left-(--active-tab-left) -z-10 h-(--active-tab-height) w-(--active-tab-width) bg-primary"
            : "bg-primary group-data-[orientation=horizontal]/tabs:bottom-0 group-data-[orientation=horizontal]/tabs:left-(--active-tab-left) group-data-[orientation=horizontal]/tabs:h-(--hh-rail) group-data-[orientation=horizontal]/tabs:w-(--active-tab-width) group-data-[orientation=vertical]/tabs:top-(--active-tab-top) group-data-[orientation=vertical]/tabs:right-0 group-data-[orientation=vertical]/tabs:h-(--active-tab-height) group-data-[orientation=vertical]/tabs:w-(--hh-rail)"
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
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-(--hh-gap-led) font-hh-mono text-hh-ctl font-semibold tracking-[0.06em] uppercase whitespace-nowrap text-muted-foreground outline-none select-none transition-colors duration-(--hh-hover) hover:text-foreground focus-visible:bg-soft focus-visible:text-foreground disabled:pointer-events-none disabled:opacity-45 data-disabled:pointer-events-none data-disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        "group-data-[variant=line]/tabs-list:h-(--hh-ctl) group-data-[variant=line]/tabs-list:px-(--hh-pad-chip) group-data-[variant=line]/tabs-list:data-active:text-(--hh-brand-text) group-data-[variant=line]/tabs-list:data-active:before:content-['['] group-data-[variant=line]/tabs-list:data-active:after:content-[']'] group-data-[variant=line]/tabs-list:before:opacity-60 group-data-[variant=line]/tabs-list:after:opacity-60 group-data-[orientation=vertical]/tabs:group-data-[variant=line]/tabs-list:justify-start",
        "group-data-[variant=well]/tabs-list:h-(--hh-ctl-sm) group-data-[variant=well]/tabs-list:px-(--hh-pad-chip) group-data-[variant=well]/tabs-list:not-first:border-l group-data-[variant=well]/tabs-list:not-first:border-border group-data-[orientation=vertical]/tabs:group-data-[variant=well]/tabs-list:not-first:border-l-0 group-data-[orientation=vertical]/tabs:group-data-[variant=well]/tabs-list:not-first:border-t group-data-[variant=well]/tabs-list:hover:bg-surface-2 group-data-[variant=well]/tabs-list:data-active:text-primary-foreground group-data-[variant=well]/tabs-list:data-active:hover:bg-transparent",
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
      className={cn("flex-1 font-hh-sans text-hh-body outline-none focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
