"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Sidebar, SidebarProvider, SidebarTrigger } from "@/components/cerulean/sidebar"

/**
 * AppLayout · Cerulean Air
 * Open sky-mist canvas shell calibrated to Cerulean Air: borderless 260px floating white Sidebar beside an open main region (no outer card wrapper around the page, so 24px white cards breathe directly on #e9f4fc).
 * AppLayoutHeader sets a 44px Outfit Light page H1 (.ca-h1) under a 16px muted greeting/caption, paired with 42px pill actions on the right.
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
          "grid min-h-dvh grid-cols-[minmax(0,1fr)] gap-[16px] bg-background p-[16px] text-[14px] text-foreground md:grid-cols-[260px_minmax(0,1fr)] md:gap-[20px] md:p-[20px]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </SidebarProvider>
  )
}

/** Sticky 260px floating white sidebar card on desktop. */
function AppLayoutSidebar({ className, ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      data-slot="app-layout-sidebar"
      className={cn("md:sticky md:top-[20px] md:h-[calc(100dvh-40px)]", className)}
      {...props}
    />
  )
}

/** Open main canvas column so nested 24px white cards and 28px .ca-atmos panels float directly on bg-background. */
function AppLayoutMain({ className, children, ...props }: React.ComponentProps<"main">) {
  return (
    <main data-slot="app-layout-main" className="grid min-w-0 content-start" {...props}>
      <div
        data-slot="app-layout-sheet"
        className={cn("grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-[20px] px-[4px] py-[4px] sm:px-[12px]", className)}
      >
        {children}
      </div>
    </main>
  )
}

/** Cerulean Air page header: optional mobile orb trigger, 16px muted caption above or below a 44px Outfit Light H1, and 42px pill actions. */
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
    <header
      data-slot="app-layout-header"
      className={cn("flex flex-wrap items-end justify-between gap-[16px] pt-[6px]", className)}
      {...props}
    >
      <div className="flex min-w-0 flex-1 items-start gap-[12px]">
        {showTrigger ? <SidebarTrigger className="mt-[4px]" /> : null}
        <div className="grid min-w-0 gap-[4px]">
          {description ? <p className="text-[15px] leading-[1.4] text-muted-foreground">{description}</p> : null}
          <h1 className="font-ca-display text-[34px] leading-[1.1] font-light tracking-[-0.02em] text-foreground sm:text-[44px]">
            {title}
          </h1>
        </div>
      </div>
      {children ? (
        <div data-slot="app-layout-actions" className="flex flex-wrap items-center gap-[8px]">
          {children}
        </div>
      ) : null}
    </header>
  )
}

/** Page sections stacked with Cerulean Air's 16px card-grid rhythm. */
function AppLayoutContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="app-layout-content" className={cn("grid min-w-0 content-start gap-[16px]", className)} {...props} />
}

export { AppLayout, AppLayoutSidebar, AppLayoutMain, AppLayoutHeader, AppLayoutContent }
