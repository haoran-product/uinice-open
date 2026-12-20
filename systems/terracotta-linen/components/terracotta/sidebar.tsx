"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { PanelLeft } from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/terracotta/avatar"
import { Button } from "@/components/terracotta/button"

/**
 * Sidebar · Terracotta Linen
 * Measured warm-linen sidebar: flush 256px warm linen column (#faf9f5) bounded on the right by a 0.5px 15%-ink
 * hairline (zero floating shadow). Features a 68px header, 24px group rhythm, 36px 8px-radius rows (12px gap, 1.5-stroke
 * icons), warm terracotta-wash active row framed by a 0.5px oat-clay hairline (.tl-nav-active), and a 69px hairline account footer.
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
          className="fixed inset-0 z-40 bg-(--tl-backdrop) md:hidden"
        />
      ) : null}
      <aside
        ref={ref}
        id={idProp ?? ctx?.id}
        tabIndex={-1}
        data-slot="sidebar"
        data-open={open || undefined}
        className={cn(
          "grid w-[256px] shrink-0 grid-rows-[auto_minmax(0,1fr)_auto] gap-(--tl-gap-sm) border-r-[0.5px] border-(--tl-hair) bg-sidebar px-(--tl-px-sm) pb-[12px] text-(length:--tl-text-body) leading-(--tl-leading) text-sidebar-foreground outline-none",
          "max-md:invisible max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-50 max-md:w-[272px] max-md:-translate-x-full max-md:shadow-tl-modal max-md:transition-[translate,visibility] max-md:duration-200 max-md:ease-(--tl-ease) max-md:data-open:visible max-md:data-open:translate-x-0 motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        {children}
      </aside>
    </SidebarCloseContext.Provider>
  )
}

/** Mobile drawer trigger (hidden from md up). Needs <SidebarProvider>. */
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

/** 68px workspace brand row. Pass name / caption / logo, or custom children. */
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
      className={cn("flex h-[68px] min-w-0 items-center gap-(--tl-gap-md) px-(--tl-px-sm)", className)}
      {...props}
    >
      {children ?? (
        <>
          <span
            data-slot="sidebar-logo"
            className="grid size-[28px] shrink-0 place-items-center rounded-(--tl-r-ctrl) bg-primary text-(length:--tl-text-xs) font-semibold text-primary-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]"
          >
            {logo}
          </span>
          <div className="grid min-w-0">
            <span className="truncate text-(length:--tl-text-body) leading-[1.3] font-semibold text-foreground">{name}</span>
            {caption ? (
              <span className="truncate text-(length:--tl-text-xs) leading-[1.3] font-normal text-(--tl-ink-3)">{caption}</span>
            ) : null}
          </div>
        </>
      )}
    </div>
  )
}

/** Scrolling nav body with 24px group rhythm. */
function SidebarContent({ className, "aria-label": ariaLabel = "Main", ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="sidebar-content"
      aria-label={ariaLabel}
      className={cn("grid min-h-0 content-start gap-[24px] overflow-y-auto px-[2px]", className)}
      {...props}
    />
  )
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-group" role="group" className={cn("grid gap-[2px]", className)} {...props} />
}

function SidebarGroupLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-label"
      className={cn("px-(--tl-px-sm) py-(--tl-py-xs) text-(length:--tl-text-xs) leading-(--tl-leading) font-medium text-(--tl-ink-3)", className)}
      {...props}
    />
  )
}

type SidebarItemProps = useRender.ComponentProps<"a"> & {
  /** Current page. Applies warm terracotta wash + full 0.5px oat-clay hairline + terracotta icon (.tl-nav-active). */
  active?: boolean
  icon?: React.ReactNode
  /** Right-aligned mono count. */
  count?: React.ReactNode
  disabled?: boolean
}

/** One 36px 8px-radius navigation row. Renders an <a> when `href` is set, otherwise a <button>. */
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
          "tl-focus flex h-(--tl-h-lg) w-full cursor-pointer items-center gap-(--tl-gap-md) rounded-(--tl-r-ctrl) px-(--tl-px-sm) text-left text-(length:--tl-text-body) leading-(--tl-leading) font-normal text-(--tl-ink-2) transition-colors duration-(--tl-quick) ease-(--tl-ease) outline-none select-none hover:bg-(--tl-stone)/75 hover:text-foreground aria-disabled:pointer-events-none aria-disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[18px]",
          active && "tl-nav-active",
          className
        ),
        children: (
          <>
            {icon}
            <span className="min-w-0 flex-1 truncate">{children}</span>
            {count != null ? (
              <span
                data-slot="sidebar-item-count"
                className="ml-auto font-tl-mono text-(length:--tl-text-xs) leading-none tabular-nums text-(--tl-ink-3)"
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

/** 69px account switcher footer separated by a 0.5px top hairline. */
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
      className={cn("grid gap-[4px] border-t-(length:--tl-hair-w) border-(--tl-hair) pt-[12px]", className)}
      {...props}
    >
      {children ?? (
        <div data-slot="sidebar-user" className="flex min-w-0 items-center gap-[10px] rounded-(--tl-r-ctrl) px-[6px] py-(--tl-py-xs)">
          <Avatar ink>
            {avatar ? <AvatarImage src={avatar} alt="" /> : null}
            <AvatarFallback>{fallback}</AvatarFallback>
          </Avatar>
          <div className="grid min-w-0">
            <span className="truncate text-(length:--tl-text-body) leading-[1.3] font-medium text-foreground">{name}</span>
            {email ? (
              <span className="truncate text-(length:--tl-text-xs) leading-[1.3] font-normal text-(--tl-ink-3)">{email}</span>
            ) : null}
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
