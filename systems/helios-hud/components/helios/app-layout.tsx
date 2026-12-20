"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Sidebar, SidebarProvider, SidebarTrigger } from "@/components/helios/sidebar"

/**
 * AppLayout · Helios HUD
 * Tactical HUD console shell: 248px (--hh-rail-w) left导轨 Sidebar + 1.5px bracketed main telemetry viewport
 * on a 24px wireframe grid (.hh-hud-grid). Below md, the sidebar collapses into a slide-in rail opened by SidebarTrigger.
 * Usage: <AppLayout><AppLayoutSidebar>…</AppLayoutSidebar><AppLayoutMain><AppLayoutHeader title="Ops" /><AppLayoutContent>…</AppLayoutContent></AppLayoutMain></AppLayout>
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
          "hh-hud-grid grid min-h-dvh grid-cols-[minmax(0,1fr)] bg-background font-hh-sans text-hh-body text-foreground md:grid-cols-[var(--hh-rail-w)_minmax(0,1fr)]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </SidebarProvider>
  )
}

/** The Sidebar rail, sticky to the viewport height on desktop. Takes every Sidebar prop. */
function AppLayoutSidebar({ className, ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      data-slot="app-layout-sidebar"
      className={cn("md:sticky md:top-0 md:h-dvh", className)}
      {...props}
    />
  )
}

/** Main telemetry viewport container with Relic padding and corner brackets. */
function AppLayoutMain({ className, children, ...props }: React.ComponentProps<"main">) {
  return (
    <main data-slot="app-layout-main" className="grid min-w-0 p-(--hh-pad-chip) sm:p-(--hh-pad-tile)" {...props}>
      <div
        data-slot="app-layout-sheet"
        className={cn(
          "hh-brackets grid min-h-[calc(100dvh-28px)] min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-(--hh-gap-btn) border-(length:--hh-frame) border-(--hh-sheet-line) bg-card/90 p-(--hh-pad-tile) sm:p-(--hh-pad-panel)",
          className
        )}
      >
        {children}
      </div>
    </main>
  )
}

/** Console title band: mobile rail trigger, Chakra Petch uppercase heading, mono // description, right action dock. */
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
      className={cn(
        "flex flex-wrap items-center gap-(--hh-gap-chip) border-b-(length:--hh-frame) border-border pb-(--hh-gap-btn)",
        className
      )}
      {...props}
    >
      {showTrigger ? <SidebarTrigger className="-ml-1" /> : null}
      <div className="grid min-w-0 flex-1 gap-(--hh-gap-led)">
        <h1 className="font-hh-display text-hh-section font-bold tracking-[0.04em] uppercase text-foreground md:truncate">
          {title}
        </h1>
        {description ? (
          <p className="font-hh-mono text-hh-meta tracking-[0.06em] uppercase text-muted-foreground before:mr-(--hh-gap-led) before:text-faint before:content-['//']">
            {description}
          </p>
        ) : null}
      </div>
      {children ? (
        <div data-slot="app-layout-actions" className="flex flex-wrap items-center gap-(--hh-gap-led)">
          {children}
        </div>
      ) : null}
    </header>
  )
}

/** Main body stack under the header with 16px Relic panel spacing. */
function AppLayoutContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="app-layout-content"
      className={cn("grid min-w-0 content-start gap-(--hh-gap-btn)", className)}
      {...props}
    />
  )
}

export { AppLayout, AppLayoutSidebar, AppLayoutMain, AppLayoutHeader, AppLayoutContent }
