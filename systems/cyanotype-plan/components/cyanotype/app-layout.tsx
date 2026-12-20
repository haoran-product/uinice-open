"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Sidebar, SidebarProvider, SidebarTrigger } from "@/components/cyanotype/sidebar"

/**
 * AppLayout · Cyanotype Plan
 * Blueprint drafting shell on the 28px coordinate grid (.hb-grid): a 244px (--hb-side-w) Sidebar artboard beside
 * a main .hb-board workspace with a 24px .hb-chrome sheet bar, 20px margins, and a 0.5px ruled header band.
 * Below md the rail collapses into a drawer triggered by SidebarTrigger in AppLayoutHeader.
 *   <AppLayout>
 *     <AppLayoutSidebar><SidebarHeader … /><SidebarContent>…</SidebarContent><SidebarFooter … /></AppLayoutSidebar>
 *     <AppLayoutMain>
 *       <AppLayoutHeader title="Drawing Register" description="42 active sheets · Rev 04"><Button>Issue sheet</Button></AppLayoutHeader>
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
          "hb-grid grid min-h-dvh grid-cols-[minmax(0,1fr)] gap-[14px] bg-background font-hb-sans text-[14px] text-foreground md:grid-cols-[var(--hb-side-w)_minmax(0,1fr)] md:p-[14px]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </SidebarProvider>
  )
}

/** Sticky 244px blueprint sidebar rail on desktop. Accepts every Sidebar prop. */
function AppLayoutSidebar({ className, ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      data-slot="app-layout-sidebar"
      className={cn("md:sticky md:top-[14px] md:h-[calc(100dvh-28px)]", className)}
      {...props}
    />
  )
}

/** Main workspace artboard (.hb-board) framed with a 24px .hb-chrome titlebar and 20px blueprint padding. */
function AppLayoutMain({ className, children, ...props }: React.ComponentProps<"main">) {
  return (
    <main data-slot="app-layout-main" className="grid min-w-0 p-[10px] md:p-0" {...props}>
      <div
        data-slot="app-layout-sheet"
        className={cn("hb-board hb-grid flex min-h-[calc(100dvh-28px)] min-w-0 flex-col overflow-hidden bg-background/85", className)}
      >
        <div className="hb-chrome">
          <span className="hb-coord">Sheet A-204</span>
          <span>BLUEPRINT WORKSPACE · 28PX GRID</span>
        </div>
        <div className="grid flex-1 grid-cols-[minmax(0,1fr)] content-start gap-(--hb-gap-block) p-(--hb-pad-node) sm:px-[28px] sm:py-[24px]">
          {children}
        </div>
      </div>
    </main>
  )
}

/** Blueprint sheet header: drawer trigger on mobile, 25px Space Grotesk title, mono description, right actions, 0.5px bottom rule. */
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
      className={cn("hb-rule flex flex-wrap items-center gap-[12px] pb-[16px]", className)}
      {...props}
    >
      {showTrigger ? <SidebarTrigger className="-ms-[4px]" /> : null}
      <div className="grid min-w-0 flex-1 gap-[4px]">
        <h1 className="hb-display text-[25px] leading-[1.05] md:truncate">{title}</h1>
        {description ? <p className="hb-coord text-(--hb-ink-dim)">{description}</p> : null}
      </div>
      {children ? (
        <div data-slot="app-layout-actions" className="flex flex-wrap items-center gap-(--hb-gap-tight)">
          {children}
        </div>
      ) : null}
    </header>
  )
}

/** Page body under the header: sections stacked on a 20px blueprint rhythm. */
function AppLayoutContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="app-layout-content" className={cn("grid min-w-0 content-start gap-(--hb-gap-block)", className)} {...props} />
}

export { AppLayout, AppLayoutSidebar, AppLayoutMain, AppLayoutHeader, AppLayoutContent }
