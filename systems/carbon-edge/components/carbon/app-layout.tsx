"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Sidebar, SidebarProvider, SidebarTrigger } from "@/components/carbon/sidebar"

/**
 * AppLayout · Carbon Edge
 * Measured IBM Carbon v11 UI Shell layout: flush 256px left panel (.ce-shell-nav) docked edge-to-edge against the main workspace with 1px structural rules and zero floating outer card gutters.
 * AppLayoutHeader renders a full-bleed Carbon heading-04 (28px/36px Regular) band separated by a 1px bottom divider.
 *   <AppLayout>
 *     <AppLayoutSidebar><SidebarHeader … /><SidebarContent>…</SidebarContent><SidebarFooter … /></AppLayoutSidebar>
 *     <AppLayoutMain>
 *       <AppLayoutHeader title="Orders" description="1,284 this month"><Button>New order</Button></AppLayoutHeader>
 *       <AppLayoutContent>…</AppLayoutContent>
 *     </AppLayoutMain>
 *   </AppLayout>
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
          "grid min-h-dvh grid-cols-[minmax(0,1fr)] bg-background text-[14px] leading-[20px] tracking-[0.16px] text-foreground md:grid-cols-[var(--ce-rail-w)_minmax(0,1fr)]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </SidebarProvider>
  )
}

/** Flush sticky 256px left panel spanning the full viewport height. */
function AppLayoutSidebar({ className, ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      data-slot="app-layout-sidebar"
      className={cn("md:sticky md:top-0 md:h-dvh", className)}
      {...props}
    />
  )
}

/** Edge-to-edge main workspace region without floating SaaS card margins. */
function AppLayoutMain({ className, children, ...props }: React.ComponentProps<"main">) {
  return (
    <main data-slot="app-layout-main" className="grid min-w-0 bg-background" {...props}>
      <div
        data-slot="app-layout-sheet"
        className={cn("grid min-h-dvh min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-6 p-4 sm:p-8", className)}
      >
        {children}
      </div>
    </main>
  )
}

/** Carbon page title band with 28px/36px heading-04 type, 12px mono description, and 1px bottom rule. */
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
  /** Show the SidebarTrigger before the title on small screens. */
  showTrigger?: boolean
}) {
  return (
    <header
      data-slot="app-layout-header"
      className={cn("flex flex-wrap items-center gap-4 border-b border-(--ce-rule) pb-4", className)}
      {...props}
    >
      {showTrigger ? <SidebarTrigger className="-ml-2" /> : null}
      <div className="grid min-w-0 flex-1 gap-1">
        <h1 className="ce-heading text-[28px] leading-[36px] text-foreground md:truncate">{title}</h1>
        {description ? <p className="ce-meta text-(--ce-ink-secondary)">{description}</p> : null}
      </div>
      {children ? (
        <div data-slot="app-layout-actions" className="flex flex-wrap items-center gap-2">
          {children}
        </div>
      ) : null}
    </header>
  )
}

/** Main workspace body stacked on Carbon's 24px vertical rhythm. */
function AppLayoutContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="app-layout-content" className={cn("grid min-w-0 content-start gap-6", className)} {...props} />
}

export { AppLayout, AppLayoutSidebar, AppLayoutMain, AppLayoutHeader, AppLayoutContent }
