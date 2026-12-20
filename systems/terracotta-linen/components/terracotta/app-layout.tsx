"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Sidebar, SidebarProvider, SidebarTrigger } from "@/components/terracotta/sidebar"

/**
 * AppLayout · Terracotta Linen
 * Measured fullscreen workspace layout: a flush 256px warm linen Sidebar with a 0.5px right hairline beside a
 * 12px linen bed framing a 16px-radius 0.5px-hairline .tl-page-sheet document canvas with a 64px header strip and
 * 24px content rhythm.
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
          "grid min-h-dvh grid-cols-[minmax(0,1fr)] bg-(--tl-linen) text-(length:--tl-text-body) leading-(--tl-leading) text-foreground md:grid-cols-[256px_minmax(0,1fr)]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </SidebarProvider>
  )
}

/** Sticky 256px sidebar column kept in view while the workspace scrolls. */
function AppLayoutSidebar({ className, ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      data-slot="app-layout-sidebar"
      className={cn("md:sticky md:top-0 md:h-dvh", className)}
      {...props}
    />
  )
}

/** 12px outer linen gutter framing the 16px-radius .tl-page-sheet workspace sheet. */
function AppLayoutMain({ className, children, ...props }: React.ComponentProps<"main">) {
  return (
    <main data-slot="app-layout-main" className="grid min-w-0 p-[12px]" {...props}>
      <div
        data-slot="app-layout-sheet"
        className={cn(
          "tl-page-sheet grid min-h-[calc(100dvh-24px)] min-w-0 grid-cols-[minmax(0,1fr)] content-start",
          className
        )}
      >
        {children}
      </div>
    </main>
  )
}

/** Fullscreen 64px App header bar with 0.5px bottom hairline, 20px/28px title, caption, and right-aligned actions. */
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
        "flex min-h-[64px] flex-wrap items-center gap-[12px] border-b-(length:--tl-hair-w) border-(--tl-hair) px-(--tl-px-lg) py-[12px] sm:px-[24px]",
        className
      )}
      {...props}
    >
      {showTrigger ? <SidebarTrigger className="-ml-[4px]" /> : null}
      <div className="grid min-w-0 flex-1 gap-[2px]">
        <h1 className="text-[20px] leading-[1.25] font-semibold tracking-[-0.015em] text-foreground md:truncate">
          {title}
        </h1>
        {description ? <p className="text-(length:--tl-text-xs) leading-(--tl-leading) text-(--tl-ink-3)">{description}</p> : null}
      </div>
      {children ? (
        <div data-slot="app-layout-actions" className="flex flex-wrap items-center gap-[8px]">
          {children}
        </div>
      ) : null}
    </header>
  )
}

/** Workspace body under the 64px header: 24px padding and 24px vertical section rhythm. */
function AppLayoutContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="app-layout-content"
      className={cn("grid min-w-0 content-start gap-[24px] p-[16px] sm:p-[24px]", className)}
      {...props}
    />
  )
}

export { AppLayout, AppLayoutSidebar, AppLayoutMain, AppLayoutHeader, AppLayoutContent }
