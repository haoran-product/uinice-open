"use client"

/**
 * Sidebar · Linen Echo
 * 256px soft linen-gray (#FAFAFA) navigation rail with a 7.5% hairline right seam; 32px
 * 8px-radius icon-and-label rows switch via a 4.3% black wash active surface and zero left bars.
 */

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { PanelLeftIcon } from "lucide-react"

import { Button } from "@/components/linen/button"
import { cn } from "@/lib/utils"

type SidebarCtxValue = {
  open: boolean
  setOpen: (v: boolean) => void
  toggle: () => void
}

const SidebarCtx = React.createContext<SidebarCtxValue | null>(null)

function useSidebar() {
  const ctx = React.useContext(SidebarCtx)
  if (!ctx) return { open: true, setOpen: () => {}, toggle: () => {} }
  return ctx
}

function SidebarProvider({
  open: controlled,
  defaultOpen = true,
  onOpenChange,
  children,
}: {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
}) {
  const [internal, setInternal] = React.useState(defaultOpen)
  const open = controlled ?? internal
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (controlled === undefined) setInternal(next)
      onOpenChange?.(next)
    },
    [controlled, onOpenChange]
  )
  const toggle = React.useCallback(() => setOpen(!open), [open, setOpen])

  return (
    <SidebarCtx.Provider value={{ open, setOpen, toggle }}>
      {children}
    </SidebarCtx.Provider>
  )
}

function Sidebar({ className, ...props }: React.ComponentProps<"aside">) {
  const { open } = useSidebar()
  return (
    <aside
      data-slot="sidebar"
      data-state={open ? "expanded" : "collapsed"}
      className={cn(
        "le-rail flex h-full shrink-0 flex-col font-le-sans transition-[width,opacity] duration-[150ms] ease-(--le-ease)",
        open ? "w-[256px] opacity-100" : "w-0 overflow-hidden border-r-0 opacity-0",
        className
      )}
      {...props}
    />
  )
}

function SidebarTrigger({ className, onClick, ...props }: React.ComponentProps<typeof Button>) {
  const { toggle } = useSidebar()
  return (
    <Button
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon-sm"
      aria-label="Toggle sidebar"
      onClick={(e) => {
        toggle()
        onClick?.(e)
      }}
      className={className}
      {...props}
    >
      <PanelLeftIcon />
    </Button>
  )
}

function SidebarHeader({
  className,
  name,
  caption,
  logo,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  name?: React.ReactNode
  caption?: React.ReactNode
  logo?: React.ReactNode
}) {
  return (
    <div
      data-slot="sidebar-header"
      className={cn("flex h-[52px] items-center gap-[10px] px-[14px]", className)}
      {...props}
    >
      {children ?? (
        <>
          {logo && (
            <div className="flex size-[28px] shrink-0 items-center justify-center rounded-[8px] bg-primary text-primary-foreground">
              {logo}
            </div>
          )}
          <div className="min-w-0 flex-1">
            {name && (
              <div className="truncate font-le-display text-[15px] leading-[20px] font-medium tracking-[-0.08px] text-foreground">
                {name}
              </div>
            )}
            {caption && (
              <div className="truncate text-[12px] leading-[16px] tracking-[0.03px] text-(--le-muted)">
                {caption}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}

function SidebarContent({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="sidebar-content"
      className={cn("flex flex-1 flex-col gap-[16px] overflow-y-auto px-[12px] py-[8px]", className)}
      {...props}
    />
  )
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="sidebar-group" className={cn("flex flex-col gap-[2px]", className)} {...props} />
  )
}

function SidebarGroupLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-label"
      className={cn(
        "flex items-center justify-between px-[10px] py-[6px] font-le-sans text-[12px] leading-[16px] font-medium tracking-[0.03px] text-(--le-faint)",
        className
      )}
      {...props}
    />
  )
}

type SidebarItemProps = Omit<useRender.ComponentProps<"a">, "children"> & {
  active?: boolean
  icon?: React.ReactNode
  count?: React.ReactNode
  disabled?: boolean
  children: React.ReactNode
}

function SidebarItem({
  className,
  active = false,
  icon,
  count,
  disabled,
  render,
  href,
  children,
  ...props
}: SidebarItemProps) {
  return useRender({
    defaultTagName: href ? "a" : "button",
    props: mergeProps<"a">(
      {
        href,
        "aria-current": active ? "page" : undefined,
        "aria-disabled": disabled || undefined,
        className: cn(
          "le-nav-item le-focus w-full cursor-pointer text-left select-none [&_svg]:size-[16px] [&_svg]:shrink-0",
          active && "bg-(--le-wash) text-foreground [&_svg]:text-foreground",
          disabled && "pointer-events-none opacity-40",
          className
        ),
        children: (
          <>
            {icon}
            <span className="min-w-0 flex-1 truncate">{children}</span>
            {count !== undefined && (
              <span className="le-figure inline-flex h-[18px] min-w-[20px] items-center justify-center rounded-full bg-(--le-wash) px-[6px] font-le-mono text-[11px] leading-[16px] text-(--le-muted)">
                {count}
              </span>
            )}
          </>
        ),
      },
      props
    ),
    render,
    state: { slot: "sidebar-item", active },
  })
}

function SidebarFooter({
  className,
  name,
  email,
  avatar,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  name?: React.ReactNode
  email?: React.ReactNode
  avatar?: string
}) {
  return (
    <div
      data-slot="sidebar-footer"
      className={cn("border-t border-(--le-hair) p-[12px]", className)}
      {...props}
    >
      {children ?? (
        <div className="flex items-center gap-[10px] rounded-[10px] px-[8px] py-[6px] transition-colors duration-[75ms] hover:bg-(--le-wash)">
          {avatar ? (
            <img src={avatar} alt="" className="size-[28px] rounded-full object-cover" />
          ) : (
            <span
              className="inline-flex size-[28px] shrink-0 items-center justify-center rounded-full text-[12px] font-medium text-white"
              style={{ backgroundImage: "var(--le-cover-slate)" }}
            >
              {typeof name === "string" ? name.slice(0, 1).toUpperCase() : "C"}
            </span>
          )}
          <div className="min-w-0 flex-1">
            {name && (
              <div className="truncate text-[13px] leading-[18px] font-medium text-foreground">
                {name}
              </div>
            )}
            {email && (
              <div className="truncate text-[12px] leading-[16px] tracking-[0.03px] text-(--le-muted)">
                {email}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export {
  Sidebar,
  SidebarProvider,
  SidebarTrigger,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarItem,
  SidebarFooter,
  useSidebar,
}
