"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { PanelLeft } from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/helios/avatar"
import { Button } from "@/components/helios/button"

/**
 * Sidebar · Helios HUD
 * Tactical HUD navigation rail: fixed --hh-rail-w (248px) width, 1.5px right frame, 34px (--hh-ctl) Azeret Mono uppercase items,
 * active row locks with warm amber wash + full 1.5px primary border + bold text (.hh-selected), and group labels render with a `// GROUP` prefix.
 * Usage: <SidebarProvider><Sidebar><SidebarHeader name="HELIOS" /><SidebarContent><SidebarGroup><SidebarGroupLabel>OPS</SidebarGroupLabel><SidebarItem active>Telemetry</SidebarItem></SidebarGroup></SidebarContent></Sidebar></SidebarProvider>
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
        <div
          aria-hidden="true"
          data-slot="sidebar-backdrop"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-(--hh-backdrop) md:hidden"
        />
      ) : null}
      <aside
        ref={ref}
        id={idProp ?? ctx?.id}
        tabIndex={-1}
        data-slot="sidebar"
        data-open={open || undefined}
        className={cn(
          "grid w-(--hh-rail-w) shrink-0 grid-rows-[auto_minmax(0,1fr)_auto] gap-(--hh-gap-chip) rounded-none border-r-(length:--hh-frame) border-(--hh-sheet-line) bg-sidebar p-(--hh-pad-chip) font-hh-mono text-hh-ctl text-sidebar-foreground outline-none",
          "max-md:invisible max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-50 max-md:w-[min(280px,calc(100vw-2rem))] max-md:-translate-x-full max-md:shadow-hh-overlay max-md:transition-[translate,visibility] max-md:duration-(--hh-hover) max-md:ease-hh max-md:data-open:visible max-md:data-open:translate-x-0 motion-reduce:transition-none",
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
      className={cn(
        "flex min-h-[44px] min-w-0 items-center gap-(--hh-gap-led) border-b-(length:--hh-hair) border-border pb-(--hh-gap-chip)",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <span
            data-slot="sidebar-logo"
            className="hh-primary grid size-(--hh-ctl-sm) shrink-0 place-items-center text-hh-ctl font-bold [&_svg:not([class*='size-'])]:size-3.5"
          >
            {logo}
          </span>
          <div className="grid min-w-0 gap-0.5 leading-tight">
            <span className="truncate font-hh-display text-hh-body font-bold tracking-[0.06em] uppercase">{name}</span>
            {caption ? (
              <span className="truncate font-hh-mono text-hh-micro tracking-[0.08em] uppercase text-muted-foreground">
                {caption}
              </span>
            ) : null}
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
      className={cn("grid min-h-0 content-start gap-(--hh-gap-chip) overflow-y-auto", className)}
      {...props}
    />
  )
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-group" role="group" className={cn("grid gap-(--hh-gap-led)", className)} {...props} />
}

function SidebarGroupLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-label"
      className={cn(
        "px-(--hh-gap-led) pt-(--hh-gap-led) pb-0.5 font-hh-mono text-hh-micro font-semibold tracking-[0.08em] uppercase text-faint before:mr-1 before:text-primary before:content-['//']",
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
          "flex h-(--hh-ctl) w-full cursor-pointer items-center gap-(--hh-gap-led) rounded-none border-(length:--hh-hair) border-transparent px-(--hh-pad-chip) text-left font-hh-mono text-hh-ctl font-medium tracking-[0.06em] uppercase text-muted-foreground transition-colors duration-(--hh-quick) ease-hh outline-none select-none hover:border-border hover:bg-surface-2 hover:text-foreground focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary aria-disabled:pointer-events-none aria-disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
          "data-active:hh-selected data-active:border-primary data-active:bg-soft data-active:font-bold data-active:text-soft-foreground data-active:shadow-[inset_0_0_0_var(--hh-frame)_var(--primary)] data-active:[&_svg]:text-brand",
          className
        ),
        children: (
          <>
            {icon}
            <span className="min-w-0 flex-1 truncate">{children}</span>
            {count != null ? (
              <span
                data-slot="sidebar-item-count"
                className="ml-auto border-(length:--hh-hair) border-border bg-surface-2 px-1.5 py-0.5 font-hh-mono text-hh-micro leading-none font-semibold text-muted-foreground tabular-nums"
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
}: React.ComponentProps<"div"> & {
  name?: React.ReactNode
  email?: React.ReactNode
  avatar?: string
  initials?: string
}) {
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
    <div
      data-slot="sidebar-footer"
      className={cn("grid gap-(--hh-gap-led) border-t-(length:--hh-hair) border-border pt-(--hh-gap-chip)", className)}
      {...props}
    >
      {children ?? (
        <div
          data-slot="sidebar-user"
          className="hh-brackets flex min-w-0 items-center gap-(--hh-gap-led) border-(length:--hh-hair) border-border bg-card p-(--hh-gap-led)"
        >
          <Avatar ink>
            {avatar ? <AvatarImage src={avatar} alt="" /> : null}
            <AvatarFallback>{fallback}</AvatarFallback>
          </Avatar>
          <div className="grid min-w-0 leading-tight">
            <span className="truncate font-hh-display text-hh-ctl font-bold uppercase">{name}</span>
            {email ? <span className="truncate font-hh-mono text-hh-micro text-muted-foreground">{email}</span> : null}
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
