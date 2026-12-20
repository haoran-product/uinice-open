"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { PanelLeft } from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/sage/avatar"
import { Button } from "@/components/sage/button"

/**
 * Sidebar · Sage Botanica
 * Flat 244px botanical rail on misty sidebar paper (1px right vein border, zero drop shadow; 28px right-rounded canopy
 * drawer below md). Brand uses a 34px 12px-squircle badge, group headers run in 9px uppercase .sb-spec-label, and active
 * 42px rows take tonal sage wash with a 1px --sb-scoop perimeter border, semibold brand ink (.sb-active-leaf), and 21px count pills.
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
          className="fixed inset-0 z-40 bg-(--sb-backdrop) md:hidden"
        />
      ) : null}
      <aside
        ref={ref}
        id={idProp ?? ctx?.id}
        tabIndex={-1}
        data-slot="sidebar"
        data-open={open || undefined}
        className={cn(
          "grid w-[244px] shrink-0 grid-rows-[auto_minmax(0,1fr)_auto] gap-[16px] border-r border-(--sb-vein) bg-sidebar px-[16px] py-[18px] text-[14px] font-medium text-sidebar-foreground outline-none",
          "max-md:invisible max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-50 max-md:w-[280px] max-md:-translate-x-full max-md:rounded-r-[28px] max-md:border-r max-md:shadow-sb-canopy max-md:transition-[translate,visibility] max-md:duration-[240ms] max-md:ease-(--sb-ease) max-md:data-open:visible max-md:data-open:translate-x-0 motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        {children}
      </aside>
    </SidebarCloseContext.Provider>
  )
}

/** 38px botanical squircle trigger that opens the mobile drawer. Hidden from md up. */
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
    <div data-slot="sidebar-header" className={cn("flex min-h-[44px] min-w-0 items-center gap-[10px] px-[4px]", className)} {...props}>
      {children ?? (
        <>
          <span
            data-slot="sidebar-logo"
            className="grid size-[36px] shrink-0 place-items-center rounded-[12px] bg-primary font-sb-display text-[14px] font-bold text-primary-foreground [&_svg]:stroke-[1.75] [&_svg:not([class*='size-'])]:size-[18px]"
          >
            {logo}
          </span>
          <div className="grid min-w-0 gap-[2px] leading-none">
            <span className="truncate font-sb-display text-[16px] font-bold tracking-[-0.01em] text-(--sb-brand-text)">{name}</span>
            {caption ? <span className="sb-spec-label truncate">{caption}</span> : null}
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
      className={cn("-mx-[4px] grid min-h-0 content-start gap-[14px] overflow-y-auto px-[4px]", className)}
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
      className={cn("sb-spec-label px-[12px] pt-[6px] pb-[4px]", className)}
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
          "relative flex h-[42px] w-full cursor-pointer items-center gap-[10px] rounded-[14px] border border-transparent px-[12px] text-left text-[14px] font-medium text-(--sb-mist) transition-[color,background-color,border-color] duration-[180ms] ease-(--sb-ease) outline-none select-none hover:bg-(--sb-dew) hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring aria-disabled:pointer-events-none aria-disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[18px]",
          "data-active:sb-active-leaf data-active:border-(--sb-scoop) data-active:bg-(--sb-leaf) data-active:font-semibold data-active:text-(--sb-brand-text) data-active:[&_svg]:text-primary",
          className
        ),
        children: (
          <>
            {icon}
            <span className="min-w-0 flex-1 truncate">{children}</span>
            {count != null ? (
              <span
                data-slot="sidebar-item-count"
                className="ml-auto inline-flex h-[21px] min-w-[21px] items-center justify-center rounded-[12px] bg-(--sb-scoop) px-[6px] text-[11px] leading-none font-semibold text-(--sb-leaf-ink) tabular-nums"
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
    <div data-slot="sidebar-footer" className={cn("grid gap-[6px] border-t border-(--sb-vein) pt-[12px]", className)} {...props}>
      {children ?? (
        <div
          data-slot="sidebar-user"
          className="flex min-w-0 items-center gap-[10px] rounded-[14px] bg-(--sb-dew)/75 p-[8px]"
        >
          <Avatar ink size="sm">
            {avatar ? <AvatarImage src={avatar} alt="" /> : null}
            <AvatarFallback>{fallback}</AvatarFallback>
          </Avatar>
          <div className="grid min-w-0 gap-[2px] leading-none">
            <span className="truncate text-[13px] font-semibold text-foreground">{name}</span>
            {email ? <span className="truncate text-[11px] font-normal text-(--sb-mist)">{email}</span> : null}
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
