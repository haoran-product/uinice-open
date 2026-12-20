"use client"

/**
 * AppLayout · Linen Echo
 * Pure white studio workbench shell pairing the flush 256px #FAFAFA sidebar rail with a 52px
 * hairline-divided header bar and spacious editorial main canvas.
 */

import * as React from "react"

import { Sidebar, SidebarProvider, SidebarTrigger } from "@/components/linen/sidebar"
import { cn } from "@/lib/utils"

function AppLayout({
  className,
  open,
  defaultOpen = true,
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
        className={cn("le-shell-root", className)}
        {...props}
      >
        {children}
      </div>
    </SidebarProvider>
  )
}

function AppLayoutSidebar({ className, ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      data-slot="app-layout-sidebar"
      className={cn("sticky top-0 h-screen", className)}
      {...props}
    />
  )
}

function AppLayoutMain({ className, children, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="app-layout-main"
      className={cn("flex min-w-0 flex-1 flex-col bg-background", className)}
      {...props}
    >
      {children}
    </main>
  )
}

function AppLayoutHeader({
  className,
  title,
  description,
  actions,
  children,
  ...props
}: Omit<React.ComponentProps<"header">, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  actions?: React.ReactNode
}) {
  return (
    <header
      data-slot="app-layout-header"
      className={cn(
        "le-topbar sticky top-0 z-20 flex items-center justify-between gap-[12px] px-[20px]",
        className
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-[10px]">
        <SidebarTrigger />
        {(title || description) && (
          <div className="flex min-w-0 items-baseline gap-[10px]">
            {title && (
              <h1 className="truncate font-le-display text-[17px] leading-[22px] font-medium tracking-[-0.08px] text-foreground">
                {title}
              </h1>
            )}
            {description && (
              <span className="hidden truncate text-[12px] leading-[16px] tracking-[0.03px] text-(--le-muted) sm:inline">
                {description}
              </span>
            )}
          </div>
        )}
        {children}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-[6px]">{actions}</div>}
    </header>
  )
}

function AppLayoutContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="app-layout-content"
      className={cn("le-shell-body", className)}
      {...props}
    />
  )
}

export {
  AppLayout,
  AppLayoutSidebar,
  AppLayoutMain,
  AppLayoutHeader,
  AppLayoutContent,
}
