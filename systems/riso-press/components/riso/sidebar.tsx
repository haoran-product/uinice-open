"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { PanelLeft } from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/riso/avatar"
import { Button } from "@/components/riso/button"

/**
 * Sidebar · Riso Press
 * 248px (--dr-index-w) margin index rail separated by a 1px 40% ink rule, 3px header head rule, 9px mono section labels,
 * 34px ruled rows (active row reverses to solid ink with a 2px drum-1 bottom rule, sunflower-yellow icon, and .dr-chip count), and a .dr-overlay mobile drawer.
 * <SidebarProvider><Sidebar><SidebarHeader name="Kiln & Drum" /><SidebarContent><SidebarItem active>Queue</SidebarItem></SidebarContent></Sidebar></SidebarProvider>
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
  if (!ctx) throw new Error("useSidebar must be used inside <SidebarProvider>.")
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
}: React.ComponentProps<"aside"> & {
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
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
    const onEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onEsc)
    if (window.matchMedia("(max-width: 767.98px)").matches) ref.current?.focus()
    return () => document.removeEventListener("keydown", onEsc)
  }, [open, setOpen])

  return (
    <SidebarCloseContext.Provider value={open ? close : null}>
      {open ? (
        <div
          aria-hidden="true"
          data-slot="sidebar-backdrop"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-(--dr-backdrop) md:hidden"
        />
      ) : null}
      <aside
        ref={ref}
        id={idProp ?? ctx?.id}
        tabIndex={-1}
        data-slot="sidebar"
        data-open={open || undefined}
        className={cn(
          "grid w-(--dr-index-w) shrink-0 grid-rows-[auto_minmax(0,1fr)_auto] gap-[14px] rounded-none border-r border-foreground/40 bg-sidebar px-[18px] py-[18px] text-[14px] text-sidebar-foreground outline-none",
          "max-md:invisible max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-50 max-md:w-[272px] max-md:-translate-x-full max-md:border-r-2 max-md:border-(--dr-rule) max-md:shadow-[3px_0_0_0_var(--dr-ink-blue)] max-md:transition-[translate,visibility] max-md:duration-(--dr-medium) max-md:ease-dr max-md:data-open:visible max-md:data-open:translate-x-0 motion-reduce:transition-none",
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
      variant="secondary"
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
      className={cn("flex min-h-[46px] min-w-0 items-center gap-[10px] border-b-[3px] border-(--dr-rule) pb-[12px]", className)}
      {...props}
    >
      {children ?? (
        <>
          <span
            data-slot="sidebar-logo"
            className="dr-ink grid size-(--dr-ctl-h-sm) shrink-0 place-items-center rounded-none font-dr-mono text-[11px] font-bold [&_svg:not([class*='size-'])]:size-[14px]"
          >
            {logo}
          </span>
          <div className="grid min-w-0 gap-[2px]">
            <span className="dr-display truncate text-[20px]">{name}</span>
            {caption ? <span className="dr-folio truncate text-muted-foreground">{caption}</span> : null}
          </div>
        </>
      )}
    </div>
  )
}

function SidebarContent({ className, "aria-label": ariaLabel = "Main", ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="sidebar-content"
      aria-label={ariaLabel}
      className={cn("grid min-h-0 content-start gap-[14px] overflow-y-auto", className)}
      {...props}
    />
  )
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-group" role="group" className={cn("grid", className)} {...props} />
}

function SidebarGroupLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-label"
      className={cn("dr-label pb-[6px] text-muted-foreground", className)}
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
          "flex h-(--dr-row-h) w-full cursor-pointer items-center gap-[10px] rounded-none border-b border-foreground/25 px-[8px] text-left font-dr-mono text-[11px] font-bold tracking-[0.14em] text-foreground uppercase transition-colors duration-(--dr-quick) ease-dr outline-none select-none hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-(--dr-ink-blue) aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[14px]",
          "data-active:border-b-2 data-active:border-b-primary data-active:bg-foreground data-active:text-background data-active:[&_svg]:text-(--dr-ink-yellow) data-active:[&_[data-slot=sidebar-item-count]]:bg-primary data-active:[&_[data-slot=sidebar-item-count]]:text-primary-foreground",
          className
        ),
        children: (
          <>
            {icon}
            <span className="min-w-0 flex-1 truncate">{children}</span>
            {count != null ? (
              <span data-slot="sidebar-item-count" className="dr-chip ml-auto">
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
}: React.ComponentProps<"div"> & {
  name?: React.ReactNode
  email?: React.ReactNode
  avatar?: string
  initials?: string
}) {
  const monogram =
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
    <div data-slot="sidebar-footer" className={cn("grid gap-[8px] border-t-2 border-(--dr-rule) pt-[12px]", className)} {...props}>
      {children ?? (
        <div data-slot="sidebar-user" className="flex min-w-0 items-center gap-[10px]">
          <Avatar ink>
            {avatar ? <AvatarImage src={avatar} alt="" /> : null}
            <AvatarFallback>{monogram}</AvatarFallback>
          </Avatar>
          <div className="grid min-w-0 gap-[2px]">
            <span className="truncate font-dr-mono text-[11px] font-bold tracking-[0.12em] uppercase">{name}</span>
            {email ? <span className="dr-folio truncate text-muted-foreground">{email}</span> : null}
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
