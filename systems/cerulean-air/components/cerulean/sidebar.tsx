"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { PanelLeft } from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/cerulean/avatar"
import { Button } from "@/components/cerulean/button"

/**
 * Sidebar · Cerulean Air
 * Floating borderless 260px white 24px card measured from Cerulean Air's AI Review left rail (px 14px, py 18px, 6px row rhythm).
 * Group labels use 10px Outfit Medium Micro (+0.06em); nav rows are 38px tall with 14px corners, active row shifts to sky-tint (--ca-tint / --ca-tint-ink).
 * Below md it slides in as a 28px .ca-float drawer opened via SidebarTrigger.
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
          className="fixed inset-0 z-40 bg-(--ca-backdrop) backdrop-blur-[4px] md:hidden"
        />
      ) : null}
      <aside
        ref={ref}
        id={idProp ?? ctx?.id}
        tabIndex={-1}
        data-slot="sidebar"
        data-open={open || undefined}
        className={cn(
          "grid w-[260px] shrink-0 grid-rows-[auto_minmax(0,1fr)_auto] gap-[14px] rounded-[24px] bg-sidebar px-[14px] py-[18px] text-[13px] font-normal text-sidebar-foreground outline-none",
          "max-md:invisible max-md:fixed max-md:inset-y-[12px] max-md:left-[12px] max-md:z-50 max-md:w-[280px] max-md:-translate-x-[calc(100%+24px)] max-md:rounded-[28px] max-md:shadow-ca-float max-md:transition-[translate,visibility] max-md:duration-200 max-md:ease-ca max-md:data-open:visible max-md:data-open:translate-x-0 motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        {children}
      </aside>
    </SidebarCloseContext.Provider>
  )
}

/** 44px circular orb trigger on small screens. Hidden from md up. */
function SidebarTrigger({ className, onClick, ...props }: React.ComponentProps<typeof Button>) {
  const { open, toggle, id } = useSidebar()
  return (
    <Button
      data-slot="sidebar-trigger"
      variant="outline"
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

/** Workspace header: 32px atmospheric gradient mark + 18px Outfit brand title. */
function SidebarHeader({
  className,
  name,
  caption,
  logo,
  children,
  ...props
}: React.ComponentProps<"div"> & { name?: React.ReactNode; caption?: React.ReactNode; logo?: React.ReactNode }) {
  return (
    <div data-slot="sidebar-header" className={cn("flex min-h-[40px] min-w-0 items-center gap-[10px] px-[4px]", className)} {...props}>
      {children ?? (
        <>
          <span
            data-slot="sidebar-logo"
            className="ca-atmos-dot grid size-[32px] shrink-0 place-items-center rounded-full font-ca-display text-[13px] font-medium [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]"
          >
            {logo}
          </span>
          <div className="grid min-w-0 leading-tight">
            <span className="truncate font-ca-display text-[17px] font-normal tracking-[-0.005em]">{name}</span>
            {caption ? <span className="truncate text-[12px] text-(--ca-muted-2)">{caption}</span> : null}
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
      className={cn("grid min-h-0 content-start gap-[12px] overflow-y-auto", className)}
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
      className={cn("ca-micro px-[12px] pt-[8px] pb-[4px] uppercase", className)}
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

/** 38px tall 14px-rounded sidebar row; active shifts to sky-tint (--ca-tint / --ca-tint-ink). */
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
          "flex h-[38px] w-full cursor-pointer items-center gap-[10px] rounded-[14px] px-[12px] text-left text-[13px] font-normal text-foreground transition-colors duration-200 ease-ca outline-none select-none hover:bg-(--ca-sunken) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[15px]",
          "data-active:bg-(--ca-tint) data-active:text-(--ca-tint-ink) data-active:hover:bg-(--ca-tint-hover) data-active:[&_svg]:text-(--ca-tint-ink)",
          className
        ),
        children: (
          <>
            {icon}
            <span className="min-w-0 flex-1 truncate">{children}</span>
            {count != null ? (
              <span data-slot="sidebar-item-count" className="ml-auto font-ca-mono text-[11px] text-(--ca-muted-2) tabular-nums">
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
    <div data-slot="sidebar-footer" className={cn("grid gap-[6px] pt-[6px]", className)} {...props}>
      {children ?? (
        <div data-slot="sidebar-user" className="ca-sunken-row flex min-w-0 items-center gap-[10px]">
          <Avatar ink>
            {avatar ? <AvatarImage src={avatar} alt="" /> : null}
            <AvatarFallback>{fallback}</AvatarFallback>
          </Avatar>
          <div className="grid min-w-0 leading-tight">
            <span className="truncate text-[13px] font-medium text-foreground">{name}</span>
            {email ? <span className="truncate text-[11px] text-(--ca-muted-2)">{email}</span> : null}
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
