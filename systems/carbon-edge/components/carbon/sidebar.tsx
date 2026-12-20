"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { PanelLeft } from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/carbon/avatar"
import { Button } from "@/components/carbon/button"

/**
 * Sidebar · Carbon Edge
 * Measured IBM Carbon v11 UI Shell Left Panel (.ce-shell-nav): flush 256px column with 1px right rule, 32px full-bleed navigation rows (16px horizontal padding), and Blue 10 tinted fill + 1px perimeter frame + semibold IBM Blue ink (.ce-nav-active) on the active item.
 * Collapses into a 0px sharp edge drawer below md triggered by <SidebarTrigger /> inside <SidebarProvider>.
 *   <SidebarProvider><div className="grid md:grid-cols-[256px_1fr]">
 *     <Sidebar><SidebarHeader name="Meridian Clearing" caption="Settlement console" logo="MC" />
 *       <SidebarContent><SidebarGroup><SidebarGroupLabel>Clearing</SidebarGroupLabel>
 *         <SidebarItem render={<Link href="/settlements" />} icon={<Box />} count={14} active>Settlements</SidebarItem>
 *       </SidebarGroup></SidebarContent>
 *       <SidebarFooter name="Claire Tan" email="c.tan@meridianclear.io" /></Sidebar>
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
          className="fixed inset-0 z-40 bg-(--ce-scrim) md:hidden"
        />
      ) : null}
      <aside
        ref={ref}
        id={idProp ?? ctx?.id}
        tabIndex={-1}
        data-slot="sidebar"
        data-open={open || undefined}
        className={cn(
          "ce-shell-nav grid w-(--ce-rail-w) shrink-0 grid-rows-[auto_minmax(0,1fr)_auto] text-[14px] leading-[18px] tracking-[0.16px] outline-none",
          "max-md:invisible max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-50 max-md:w-[256px] max-md:-translate-x-full max-md:shadow-ce-float max-md:transition-[translate,visibility] max-md:duration-150 max-md:ease-ce max-md:data-open:visible max-md:data-open:translate-x-0 motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        {children}
      </aside>
    </SidebarCloseContext.Provider>
  )
}

/** Mobile drawer toggle button (hidden from md up). Needs <SidebarProvider>. */
function SidebarTrigger({ className, onClick, ...props }: React.ComponentProps<typeof Button>) {
  const { open, toggle, id } = useSidebar()
  return (
    <Button
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon"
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

/** 48px Carbon Gray 100 workspace header strip anchored to the top of the left panel. */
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
      className={cn("ce-shell-header flex h-(--ce-shell-h) min-w-0 items-center gap-3 px-4", className)}
      {...props}
    >
      {children ?? (
        <>
          <span
            data-slot="sidebar-logo"
            className="grid size-6 shrink-0 place-items-center rounded-none bg-primary text-[12px] font-semibold text-primary-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-3.5"
          >
            {logo}
          </span>
          <div className="grid min-w-0 leading-tight">
            <span className="truncate text-[14px] leading-[18px] font-semibold text-(--ce-shell-fg)">{name}</span>
            {caption ? <span className="ce-label truncate text-(--ce-shell-muted)">{caption}</span> : null}
          </div>
        </>
      )}
    </div>
  )
}

/** Scrolling navigation list region inside the 256px left panel. */
function SidebarContent({ className, "aria-label": ariaLabel = "Main", ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="sidebar-content"
      aria-label={ariaLabel}
      className={cn("grid min-h-0 content-start gap-4 overflow-y-auto py-4", className)}
      {...props}
    />
  )
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-group" role="group" className={cn("grid gap-0", className)} {...props} />
}

function SidebarGroupLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-label"
      className={cn("ce-label px-4 pt-2 pb-1.5 font-semibold text-(--ce-ink-helper)", className)}
      {...props}
    />
  )
}

type SidebarItemProps = useRender.ComponentProps<"a"> & {
  /** Current page. Applies Blue 10 tinted selection (.ce-nav-active) and sets aria-current. */
  active?: boolean
  icon?: React.ReactNode
  /** Right-aligned tabular mono count. */
  count?: React.ReactNode
  disabled?: boolean
}

/** 32px full-bleed Carbon UI Shell left-panel link with Blue 10 tinted active fill and 1px perimeter frame. */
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
          "ce-focus ce-motion flex h-(--ce-row-sm) w-full cursor-pointer items-center gap-3 rounded-none px-4 text-left text-[14px] leading-[18px] font-normal tracking-[0.16px] text-(--ce-ink-secondary) outline-none select-none hover:bg-(--ce-layer-hover) hover:text-foreground aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4",
          active && "ce-nav-active",
          className
        ),
        children: (
          <>
            {icon}
            <span className="min-w-0 flex-1 truncate">{children}</span>
            {count != null ? (
              <span data-slot="sidebar-item-count" className="ce-meta ce-num ml-auto text-(--ce-ink-helper)">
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

/** Bottom account block docked flush with a 1px top structural border. */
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
    <div data-slot="sidebar-footer" className={cn("grid border-t border-(--ce-rule) p-4", className)} {...props}>
      {children ?? (
        <div data-slot="sidebar-user" className="flex min-w-0 items-center gap-3">
          <Avatar ink size="sm">
            {avatar ? <AvatarImage src={avatar} alt="" /> : null}
            <AvatarFallback>{fallback}</AvatarFallback>
          </Avatar>
          <div className="grid min-w-0 leading-tight">
            <span className="truncate text-[14px] leading-[18px] font-semibold text-foreground">{name}</span>
            {email ? <span className="ce-label truncate text-(--ce-ink-helper)">{email}</span> : null}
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
