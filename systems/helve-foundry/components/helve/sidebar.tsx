"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { PanelLeft } from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/helve/avatar"
import { Button } from "@/components/helve/button"

/**
 * Sidebar · Helve Foundry
 * Flush 244px (--ha-rail-w) Swiss foundry index column bounded by a 1px neutral right hairline:
 * 48px (--ha-win-h) header with flat cadmium monogram stamp, clean mono section headings, and 36px
 * rows reversing to solid carbon (.ha-active-row) with cadmium icon and tabular count — zero left bars.
 */

type SidebarContextValue = {
  open: boolean
  setOpen: (open: boolean) => void
  toggle: () => void
  id: string
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null)
const SidebarCloseContext = React.createContext<(() => void) | null>(null)

function useSidebar() {
  const ctx = React.useContext(SidebarContext)
  if (!ctx) throw new Error("Place sidebar parts inside <SidebarProvider>.")
  return ctx
}

function SidebarProvider({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
}: {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
}) {
  const [openState, setOpenState] = React.useState(defaultOpen)
  const open = openProp ?? openState
  const id = React.useId()
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setOpenState(next)
      onOpenChange?.(next)
    },
    [openProp, onOpenChange]
  )
  const value = React.useMemo(() => ({ open, setOpen, toggle: () => setOpen(!open), id }), [open, setOpen, id])
  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
}

function Sidebar({
  className,
  open: openProp,
  onOpenChange,
  id: idProp,
  children,
  ...props
}: React.ComponentProps<"aside"> & { open?: boolean; onOpenChange?: (open: boolean) => void }) {
  const ctx = React.useContext(SidebarContext)
  const open = openProp ?? ctx?.open ?? false
  const setOpen = React.useCallback(
    (next: boolean) => {
      onOpenChange?.(next)
      ctx?.setOpen(next)
    },
    [onOpenChange, ctx]
  )
  const close = React.useCallback(() => setOpen(false), [setOpen])
  const ref = React.useRef<HTMLElement>(null)

  React.useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    if (window.matchMedia("(max-width: 767.98px)").matches) ref.current?.focus()
    return () => document.removeEventListener("keydown", onKey)
  }, [open, setOpen])

  return (
    <SidebarCloseContext.Provider value={open ? close : null}>
      {open ? (
        <div aria-hidden="true" data-slot="sidebar-backdrop" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-(--ha-backdrop) md:hidden" />
      ) : null}
      <aside
        ref={ref}
        id={idProp ?? ctx?.id}
        tabIndex={-1}
        data-slot="sidebar"
        data-open={open || undefined}
        className={cn(
          "grid w-(--ha-rail-w) shrink-0 grid-rows-[auto_minmax(0,1fr)_auto] gap-[14px] rounded-none border-r border-(--ha-hair) bg-sidebar px-[14px] py-[14px] text-[14px] text-sidebar-foreground outline-none",
          "max-md:invisible max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-50 max-md:w-[272px] max-md:-translate-x-full max-md:border-r-(--ha-ink-line) max-md:shadow-(--ha-float) max-md:transition-[translate,visibility] max-md:duration-(--ha-medium) max-md:ease-ha max-md:data-open:visible max-md:data-open:translate-x-0 motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        {children}
      </aside>
    </SidebarCloseContext.Provider>
  )
}

function SidebarTrigger({ className, onClick, ...props }: React.ComponentProps<typeof Button>) {
  const { open, toggle, id } = useSidebar()
  return (
    <Button
      data-slot="sidebar-trigger"
      variant="outline"
      size="icon-sm"
      aria-label={open ? "Close sidebar" : "Open sidebar"}
      aria-expanded={open}
      aria-controls={id}
      className={cn("md:hidden", className)}
      onClick={(event) => {
        onClick?.(event)
        toggle()
      }}
      {...props}
    >
      <PanelLeft />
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
}: React.ComponentProps<"div"> & { name?: React.ReactNode; caption?: React.ReactNode; logo?: React.ReactNode }) {
  return (
    <div
      data-slot="sidebar-header"
      className={cn("flex min-h-(--ha-win-h) min-w-0 items-center gap-[10px] ha-hair-b pb-[12px]", className)}
      {...props}
    >
      {children ?? (
        <>
          <span
            data-slot="sidebar-logo"
            className="ha-btn-cadmium inline-grid size-[30px] shrink-0 place-items-center font-ha-mono text-[12px] font-bold [&_svg]:size-[14px] [&_svg]:stroke-[1.5]"
          >
            {logo}
          </span>
          <div className="grid min-w-0 gap-[2px]">
            <span className="ha-display truncate text-[16px] leading-none text-foreground">{name}</span>
            {caption ? <span className="ha-meta truncate text-(--ha-dim)">{caption}</span> : null}
          </div>
        </>
      )}
    </div>
  )
}

function SidebarContent({ className, "aria-label": ariaLabel = "Main", ...props }: React.ComponentProps<"nav">) {
  return <nav data-slot="sidebar-content" aria-label={ariaLabel} className={cn("grid min-h-0 content-start gap-[16px] overflow-y-auto", className)} {...props} />
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-group" role="group" className={cn("grid gap-[2px] border-t border-(--ha-hair)/70 pt-[10px] first:border-t-0 first:pt-0", className)} {...props} />
}

function SidebarGroupLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-label"
      className={cn(
        "ha-meta px-[10px] pb-[5px] text-[11px] font-medium text-(--ha-dim)",
        className
      )}
      {...props}
    />
  )
}

type SidebarItemProps = useRender.ComponentProps<"a"> & {
  active?: boolean
  icon?: React.ReactNode
  count?: React.ReactNode
  disabled?: boolean
}

function SidebarItem({ className, active = false, icon, count, disabled, render, href, children, ...props }: SidebarItemProps) {
  const close = React.useContext(SidebarCloseContext)
  const asButton = !render && !href
  return useRender({
    defaultTagName: asButton ? "button" : "a",
    props: mergeProps<"a">(
      {
        href,
        ...(asButton ? { type: "button" } : null),
        "aria-current": active ? "page" : undefined,
        "aria-disabled": disabled || undefined,
        onClick: () => close?.(),
        className: cn(
          "ha-focus flex h-[36px] w-full cursor-pointer items-center gap-[10px] rounded-(--ha-ctl-r) px-[10px] text-left text-[13.5px] leading-none font-medium text-sidebar-foreground transition-colors duration-(--ha-quick) ease-ha outline-none select-none hover:bg-(--ha-tray) aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-[15px] [&_svg]:shrink-0 [&_svg]:stroke-[1.5]",
          "data-active:bg-foreground data-active:font-semibold data-active:text-background data-active:hover:bg-foreground data-active:[&_svg]:text-primary data-active:[&_[data-slot=sidebar-item-count]]:border-transparent data-active:[&_[data-slot=sidebar-item-count]]:bg-primary data-active:[&_[data-slot=sidebar-item-count]]:text-primary-foreground",
          className
        ),
        children: (
          <>
            {icon}
            <span className="min-w-0 flex-1 truncate">{children}</span>
            {count != null ? (
              <span
                data-slot="sidebar-item-count"
                className="ha-pill ha-num ml-auto h-[20px] border-(--ha-hair) bg-(--ha-tray) px-[6px] font-ha-mono text-[11px] font-medium text-muted-foreground"
              >
                {count}
              </span>
            ) : null}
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
  initials,
  children,
  ...props
}: React.ComponentProps<"div"> & { name?: React.ReactNode; email?: React.ReactNode; avatar?: string; initials?: string }) {
  const fallback =
    initials ??
    (typeof name === "string"
      ? name
          .split(/\s+/)
          .map((part) => part[0])
          .join("")
          .slice(0, 2)
          .toUpperCase()
      : "")
  return (
    <div data-slot="sidebar-footer" className={cn("grid gap-[8px] border-t border-(--ha-hair) pt-[12px]", className)} {...props}>
      {children ?? (
        <div data-slot="sidebar-user" className="flex min-w-0 items-center gap-[10px] px-[4px]">
          <Avatar ink>
            {avatar ? <AvatarImage src={avatar} alt="" /> : null}
            <AvatarFallback>{fallback}</AvatarFallback>
          </Avatar>
          <div className="grid min-w-0 gap-[2px]">
            <span className="truncate text-[13.5px] leading-none font-semibold text-foreground">{name}</span>
            {email ? <span className="truncate font-ha-mono text-[11px] text-(--ha-dim)">{email}</span> : null}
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
