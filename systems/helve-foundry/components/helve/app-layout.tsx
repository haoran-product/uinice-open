"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Sidebar, SidebarProvider, SidebarTrigger } from "@/components/helve/sidebar"

/**
 * AppLayout · Helve Foundry
 * Flush architectural Swiss foundry shell: 244px (--ha-rail-w) hairline-bounded Sidebar beside an archival
 * newsprint workspace (zero floating gutter boxes). AppLayoutHeader sets an Archivo 32px bold headline over
 * a 2px horizontal carbon rule with  IBM Plex Mono metadata.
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
          "grid min-h-dvh grid-cols-[minmax(0,1fr)] bg-background text-[15px] leading-[1.48] text-foreground md:grid-cols-[var(--ha-rail-w)_minmax(0,1fr)]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </SidebarProvider>
  )
}

function AppLayoutSidebar({ className, ...props }: React.ComponentProps<typeof Sidebar>) {
  return <Sidebar data-slot="app-layout-sidebar" className={cn("md:sticky md:top-0 md:h-dvh", className)} {...props} />
}

function AppLayoutMain({ className, children, ...props }: React.ComponentProps<"main">) {
  return (
    <main data-slot="app-layout-main" className="grid min-w-0 bg-background" {...props}>
      <div
        data-slot="app-layout-sheet"
        className={cn(
          "grid min-h-dvh min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-[24px] p-[20px] sm:px-[32px] sm:py-[28px]",
          className
        )}
      >
        {children}
      </div>
    </main>
  )
}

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
      className={cn("flex flex-wrap items-center gap-[14px] ha-hair-b pb-[18px]", className)}
      {...props}
    >
      {showTrigger ? <SidebarTrigger className="-ml-[4px]" /> : null}
      <div className="grid min-w-0 flex-1 gap-[4px]">
        <h1 className="ha-display font-ha-display text-[28px] leading-[1.08] font-bold tracking-[-0.035em] text-foreground sm:text-[32px] md:truncate">
          {title}
        </h1>
        {description ? (
          <p className="ha-meta font-ha-mono text-[11px] text-(--ha-dim)">{description}</p>
        ) : null}
      </div>
      {children ? (
        <div data-slot="app-layout-actions" className="flex flex-wrap items-center gap-[10px]">
          {children}
        </div>
      ) : null}
    </header>
  )
}

function AppLayoutContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="app-layout-content" className={cn("grid min-w-0 content-start gap-[24px]", className)} {...props} />
}

export { AppLayout, AppLayoutSidebar, AppLayoutMain, AppLayoutHeader, AppLayoutContent }
