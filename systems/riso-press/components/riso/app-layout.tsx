"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Sidebar, SidebarProvider, SidebarTrigger } from "@/components/riso/sidebar"

/**
 * AppLayout · Riso Press
 * Broadsheet workspace shell: 248px (--dr-index-w) margin index rail next to an archival cream column split by a 1px hairline.
 * AppLayoutHeader closes with a 3px ink head rule, Antonio display title with blue ghost, and mono folio description.
 * <AppLayout><AppLayoutSidebar>…</AppLayoutSidebar><AppLayoutMain><AppLayoutHeader title="Press queue" /><AppLayoutContent>…</AppLayoutContent></AppLayoutMain></AppLayout>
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
          "dr-grain grid min-h-dvh grid-cols-[minmax(0,1fr)] bg-background text-[14px] leading-[1.5] text-foreground md:grid-cols-[var(--dr-index-w)_minmax(0,1fr)]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </SidebarProvider>
  )
}

/** Sticky 248px folio index column on desktop; drawer on phones. */
function AppLayoutSidebar({ className, ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      data-slot="app-layout-sidebar"
      className={cn("md:sticky md:top-0 md:h-dvh", className)}
      {...props}
    />
  )
}

/** Main broadsheet column with bleeding top margin and 32px desktop gutter. */
function AppLayoutMain({ className, children, ...props }: React.ComponentProps<"main">) {
  return (
    <main data-slot="app-layout-main" className="grid min-w-0" {...props}>
      <div
        data-slot="app-layout-sheet"
        className={cn(
          "relative grid min-h-dvh min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-[18px] bg-background px-[18px] py-[18px] md:px-(--dr-margin) md:py-(--dr-margin)",
          className
        )}
      >
        {children}
      </div>
    </main>
  )
}

/** Broadsheet masthead row: mobile trigger, 40px Antonio display headline, 10px mono folio note, 3px ink head rule. */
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
      className={cn("flex flex-wrap items-end gap-[14px] border-b-[3px] border-(--dr-rule) pb-[14px]", className)}
      {...props}
    >
      {showTrigger ? <SidebarTrigger className="self-center" /> : null}
      <div className="grid min-w-0 flex-1 gap-[6px]">
        <h1 className="dr-display dr-ghost text-[36px] md:truncate md:text-[40px]">{title}</h1>
        {description ? <p className="dr-folio text-muted-foreground">{description}</p> : null}
      </div>
      {children ? (
        <div data-slot="app-layout-actions" className="flex flex-wrap items-center gap-[10px]">
          {children}
        </div>
      ) : null}
    </header>
  )
}

/** Main editorial flow under the masthead with 18px vertical spacing. */
function AppLayoutContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="app-layout-content" className={cn("grid min-w-0 content-start gap-[18px]", className)} {...props} />
}

export { AppLayout, AppLayoutSidebar, AppLayoutMain, AppLayoutHeader, AppLayoutContent }
