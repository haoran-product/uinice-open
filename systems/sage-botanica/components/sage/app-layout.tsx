"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Sidebar, SidebarProvider, SidebarTrigger } from "@/components/sage/sidebar"

/**
 * AppLayout · Sage Botanica
 * Open botanical workspace shell on .sb-botanical-canvas (misty sage paper with subtle ring watermarks):
 * a flat 244px left Sidebar next to an unboxed main column with 19px mobile / 32px desktop gutters, a 35px Outfit .sb-display
 * page heading, and 22px vertical section rhythm. Zero floating gray double-panels.
 */
function AppLayout({
  className,
  open,
  defaultOpen,
  onOpenChange,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  return (
    <SidebarProvider open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <div
        data-slot="app-layout"
        className={cn(
          "sb-botanical-canvas grid min-h-dvh grid-cols-[minmax(0,1fr)] text-[14px] text-foreground md:grid-cols-[244px_minmax(0,1fr)]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </SidebarProvider>
  )
}

/** The Sidebar, pinned full-height on desktop. Takes every Sidebar prop. */
function AppLayoutSidebar({ className, ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      data-slot="app-layout-sidebar"
      className={cn("md:sticky md:top-0 md:h-dvh", className)}
      {...props}
    />
  )
}

/** Open botanical workspace column on misty sage paper (19px mobile / 32px desktop margin). */
function AppLayoutMain({ className, children, ...props }: React.ComponentProps<"main">) {
  return (
    <main data-slot="app-layout-main" className="min-w-0" {...props}>
      <div
        data-slot="app-layout-sheet"
        className={cn(
          "mx-auto grid min-h-dvh w-full max-w-[1160px] min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-[22px] px-[19px] py-[20px] sm:px-[32px] sm:py-[28px]",
          className
        )}
      >
        {children}
      </div>
    </main>
  )
}

/** Page heading bar: mobile squircle trigger, 35px Outfit display title (26px mobile), kicker caption, trailing actions. */
function AppLayoutHeader({
  className,
  title,
  description,
  showTrigger = true,
  children,
  ...props
}: Omit<React.ComponentProps<"header">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  showTrigger?: boolean
}) {
  return (
    <header data-slot="app-layout-header" className={cn("flex flex-wrap items-center gap-[14px]", className)} {...props}>
      {showTrigger ? <SidebarTrigger /> : null}
      <div className="grid min-w-0 flex-1 gap-[4px]">
        <h1 className="font-sb-display text-[26px] leading-[31px] font-medium tracking-[-0.02em] sm:text-[35px] sm:leading-[42px] md:truncate">
          {title}
        </h1>
        {description ? <p className="text-[13px] leading-[18px] text-(--sb-mist)">{description}</p> : null}
      </div>
      {children ? (
        <div data-slot="app-layout-actions" className="flex flex-wrap items-center gap-[10px]">
          {children}
        </div>
      ) : null}
    </header>
  )
}

/** Page sections stacked with a 22px botanical gap. */
function AppLayoutContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="app-layout-content" className={cn("grid min-w-0 content-start gap-[22px]", className)} {...props} />
}

export { AppLayout, AppLayoutSidebar, AppLayoutMain, AppLayoutHeader, AppLayoutContent }
