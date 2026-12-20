"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { PanelLeft } from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/cyanotype/avatar"
import { Button } from "@/components/cyanotype/button"

/**
 * Sidebar · Cyanotype Plan
 * 244px (--hb-side-w) architectural blueprint navigation artboard (.hb-board, 8px radius, 1px --hb-rule border).
 * Workspace header carries a 36px circular indicator disc and 0.5px divider; group labels use  IBM Plex Mono
 * coordinates (.hb-coord); active nav items lock with full-perimeter 1px primary border + soft cyan wash (.hb-selected —
 * never a left vertical accent bar).
 *
 *   <SidebarProvider><div className="grid md:grid-cols-[244px_1fr]">
 *     <Sidebar><SidebarHeader name="Kōzō Studio" caption="Pro workspace" logo="M" />
 *       <SidebarContent><SidebarGroup><SidebarGroupLabel>Main</SidebarGroupLabel>
 *         <SidebarItem render={<Link href="/sheets" />} icon={<Box />} count={12} active>Sheets</SidebarItem>
 *       </SidebarGroup></SidebarContent>
 *       <SidebarFooter name="Hannah Lindholm" email="hannah@kozo-struct.io" /></Sidebar>
 *     <main>…<SidebarTrigger />…</main></div></SidebarProvider>
 */

type SidebarContextValue = {
  open: boolean
  setOpen: (open: boolean) => void
  toggle: () => void
  id: string
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null)
const SidebarCloseContext = React.createContext<(() => void) | null>(null)

/** Read or change the mobile open state from anywhere inside <SidebarProvider>. */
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
  /** Mobile drawer state (ignored on md and up, where the sidebar is always shown). */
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
  /** Mobile drawer state. Falls back to <SidebarProvider>. */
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
          className="fixed inset-0 z-40 bg-(--hb-backdrop) md:hidden"
        />
      ) : null}
      <aside
        ref={ref}
        id={idProp ?? ctx?.id}
        tabIndex={-1}
        data-slot="sidebar"
        data-open={open || undefined}
        className={cn(
          "hb-board grid w-(--hb-side-w) shrink-0 grid-rows-[auto_minmax(0,1fr)_auto] gap-[12px] bg-sidebar p-[14px] text-[14px] leading-[20px] font-medium text-sidebar-foreground outline-none",
          "max-md:invisible max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-50 max-md:w-[272px] max-md:-translate-x-full max-md:rounded-l-none max-md:shadow-(--hb-float) max-md:transition-[translate,visibility] max-md:duration-(--hb-medium) max-md:ease-(--hb-ease) max-md:data-open:visible max-md:data-open:translate-x-0 motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        {children}
      </aside>
    </SidebarCloseContext.Provider>
  )
}

/** Hamburger that opens the sidebar on small screens. Hidden from md up. Needs <SidebarProvider>. */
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

/** Workspace block with 36px blueprint indicator logo and 0.5px divider. */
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
      className={cn("hb-rule flex min-h-[48px] min-w-0 items-center gap-(--hb-gap-tight) px-[4px] pb-[12px]", className)}
      {...props}
    >
      {children ?? (
        <>
          <span
            data-slot="sidebar-logo"
            className="hb-indicator size-(--hb-h-ind) border border-sidebar-primary bg-sidebar-primary text-[12px] font-bold text-sidebar-primary-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4"
          >
            {logo}
          </span>
          <div className="grid min-w-0 gap-[2px] leading-tight">
            <span className="font-hb-display truncate text-[15px] font-bold tracking-[-0.015em]">{name}</span>
            {caption ? <span className="hb-coord truncate text-(--hb-ink-dim)">{caption}</span> : null}
          </div>
        </>
      )}
    </div>
  )
}

/** The scrolling middle row that holds groups and items. Renders a <nav>. */
function SidebarContent({ className, "aria-label": ariaLabel = "Main", ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="sidebar-content"
      aria-label={ariaLabel}
      className={cn("-mx-[4px] grid min-h-0 content-start gap-[4px] overflow-y-auto px-[4px]", className)}
      {...props}
    />
  )
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-group" role="group" className={cn("grid gap-[4px]", className)} {...props} />
}

function SidebarGroupLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-label"
      className={cn("hb-coord px-[10px] pt-[12px] pb-[4px] text-(--hb-ink-dim)", className)}
      {...props}
    />
  )
}

type SidebarItemProps = useRender.ComponentProps<"a"> & {
  /** Current page. Locks the item with full-perimeter .hb-selected border + cyan wash and sets aria-current. */
  active?: boolean
  icon?: React.ReactNode
  /** Right-aligned number, e.g. unread orders. */
  count?: React.ReactNode
  disabled?: boolean
}

/**
 * One nav row (36px --hb-h-ind). Renders an <a> when `href` is set, otherwise a <button>.
 */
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
          "flex h-(--hb-h-ind) w-full cursor-pointer items-center gap-(--hb-gap-tight) rounded-(--hb-r-ctl) border border-transparent px-[10px] text-left text-[13px] leading-[19px] font-medium text-sidebar-foreground/85 transition-[background-color,border-color,color] duration-140 ease-(--hb-ease) outline-none select-none hover:border-(--hb-hair) hover:bg-(--hb-well)/75 hover:text-sidebar-foreground focus-visible:outline-[1.5px] focus-visible:outline-offset-[-1.5px] focus-visible:outline-sidebar-ring aria-disabled:pointer-events-none aria-disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4",
          "data-active:border-sidebar-primary data-active:bg-sidebar-accent data-active:font-semibold data-active:text-sidebar-accent-foreground data-active:hover:bg-(--hb-select-hover) data-active:[&_svg]:text-sidebar-primary",
          className
        ),
        children: (
          <>
            {icon}
            <span className="min-w-0 flex-1 truncate">{children}</span>
            {count != null ? (
              <span data-slot="sidebar-item-count" className="ml-auto font-hb-mono text-[11px] font-semibold text-(--hb-ink-dim) tabular-nums">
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

/** Signed-in user card separated by a 0.5px blueprint rule. */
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
  /** Image URL for the avatar. */
  avatar?: string
  /** Fallback letters; defaults to the first letters of `name` when it is a string. */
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
    <div data-slot="sidebar-footer" className={cn("grid gap-[6px] border-t-[0.5px] border-(--hb-hair) pt-[10px]", className)} {...props}>
      {children ?? (
        <div
          data-slot="sidebar-user"
          className="flex min-w-0 items-center gap-(--hb-gap-tight) rounded-(--hb-r-ctl) p-[4px]"
        >
          <Avatar ink>
            {avatar ? <AvatarImage src={avatar} alt="" /> : null}
            <AvatarFallback>{fallback}</AvatarFallback>
          </Avatar>
          <div className="grid min-w-0 gap-[1px] leading-tight">
            <span className="truncate text-[13px] font-semibold">{name}</span>
            {email ? <span className="truncate font-hb-mono text-[11px] font-normal text-(--hb-ink-dim)">{email}</span> : null}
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
