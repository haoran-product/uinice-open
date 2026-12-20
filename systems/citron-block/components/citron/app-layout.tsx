"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Sidebar, SidebarProvider, SidebarTrigger } from "@/components/citron/sidebar"

/**
 * AppLayout · Citron Block
 * Two-block neo-brutal workspace shell: a sticky 248px .cb-block Sidebar and a 2px-bordered .cb-block main
 * paper panel separated by 12px gutters on bg-background. Header pairs a 30px bold title with a DM Mono kicker caption.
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
          "grid min-h-dvh grid-cols-[minmax(0,1fr)] gap-[12px] bg-background text-[14px] leading-[20px] text-foreground md:grid-cols-[var(--cb-sidebar-w)_minmax(0,1fr)] md:p-[12px]",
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
  return (
    <Sidebar
      data-slot="app-layout-sidebar"
      className={cn("md:sticky md:top-[12px] md:h-[calc(100dvh-24px)]", className)}
      {...props}
    />
  )
}

function AppLayoutMain({ className, children, ...props }: React.ComponentProps<"main">) {
  return (
    <main data-slot="app-layout-main" className="grid min-w-0 p-[12px] md:p-0" {...props}>
      <div
        data-slot="app-layout-sheet"
        className={cn(
          "cb-block grid min-h-[calc(100dvh-24px)] min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-[24px] bg-paper p-[16px] sm:p-(--cb-pad)",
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
    <header data-slot="app-layout-header" className={cn("flex flex-wrap items-center gap-[12px] border-b-2 border-border pb-[16px]", className)} {...props}>
      {showTrigger ? <SidebarTrigger /> : null}
      <div className="grid min-w-0 flex-1 gap-[4px]">
        <h1 className="text-[28px] leading-[34px] font-extrabold tracking-[-0.03em] md:truncate">{title}</h1>
        {description ? <p className="cb-mono-tag text-ink-dim">{description}</p> : null}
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
