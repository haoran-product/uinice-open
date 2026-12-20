"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { PanelLeft } from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/citron/avatar"
import { Button } from "@/components/citron/button"

/**
 * Sidebar · Citron Block
 * Neo-brutal 248px navigation block (.cb-block): 2px solid black frame, 5px corners, 4px 4px shadow,
 * 36px citron square stamp header, .cb-kicker section headings, 40px nav rows that lock into solid citron
 * with a 2px border and 2px shadow when active, and a framed paper-alt account footer.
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
          className="fixed inset-0 z-40 bg-(--cb-backdrop) md:hidden"
        />
      ) : null}
      <aside
        ref={ref}
        id={idProp ?? ctx?.id}
        tabIndex={-1}
        data-slot="sidebar"
        data-open={open || undefined}
        className={cn(
          "cb-block grid w-(--cb-sidebar-w) shrink-0 grid-rows-[auto_minmax(0,1fr)_auto] gap-[14px] bg-sidebar p-[14px] text-[14px] leading-[20px] font-medium text-sidebar-foreground outline-none",
          "max-md:invisible max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-50 max-md:w-[280px] max-md:-translate-x-full max-md:rounded-none max-md:border-y-0 max-md:border-l-0 max-md:shadow-cb-modal max-md:transition-[translate,visibility] max-md:duration-200 max-md:ease-cb max-md:data-open:visible max-md:data-open:translate-x-0 motion-reduce:transition-none",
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
    <div data-slot="sidebar-header" className={cn("flex min-h-[48px] min-w-0 items-center gap-[10px] border-b-2 border-border pb-[12px]", className)} {...props}>
      {children ?? (
        <>
          <span
            data-slot="sidebar-logo"
            className="cb-frame grid size-(--cb-h-sm) shrink-0 place-items-center bg-primary text-[14px] font-extrabold text-primary-foreground shadow-cb-tight [&_svg]:stroke-[2] [&_svg:not([class*='size-'])]:size-[18px]"
          >
            {logo}
          </span>
          <div className="grid min-w-0 leading-tight">
            <span className="truncate text-[15px] font-extrabold tracking-[-0.02em]">{name}</span>
            {caption ? <span className="cb-mono-tag truncate text-[10px] text-ink-dim">{caption}</span> : null}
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
      className={cn("grid min-h-0 content-start gap-[12px] overflow-y-auto pr-[2px]", className)}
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
      className={cn("cb-kicker px-[6px] pt-[6px] pb-[4px] text-ink-dim", className)}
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
          "flex h-(--cb-h) w-full cursor-pointer items-center gap-[10px] rounded-(--cb-radius) border-2 border-transparent px-[10px] text-left text-[14px] leading-[20px] font-bold text-foreground transition-colors duration-(--cb-quick) ease-cb outline-none select-none hover:border-border hover:bg-citron-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground aria-disabled:pointer-events-none aria-disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[2] [&_svg:not([class*='size-'])]:size-[16px]",
          "data-active:border-border data-active:bg-primary data-active:text-primary-foreground data-active:shadow-cb-tight",
          className
        ),
        children: (
          <>
            {icon}
            <span className="min-w-0 flex-1 truncate">{children}</span>
            {count != null ? (
              <span data-slot="sidebar-item-count" className="cb-frame ml-auto bg-paper-alt px-[6px] py-[1px] font-cb-mono text-[11px] font-bold text-foreground">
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
    <div data-slot="sidebar-footer" className={cn("grid gap-[6px] border-t-2 border-border pt-[12px]", className)} {...props}>
      {children ?? (
        <div
          data-slot="sidebar-user"
          className="cb-frame flex min-w-0 items-center gap-[10px] bg-paper-alt p-[8px]"
        >
          <Avatar ink size="sm">
            {avatar ? <AvatarImage src={avatar} alt="" /> : null}
            <AvatarFallback>{fallback}</AvatarFallback>
          </Avatar>
          <div className="grid min-w-0 leading-tight">
            <span className="truncate text-[13px] font-bold">{name}</span>
            {email ? <span className="truncate text-[11px] font-medium text-ink-dim">{email}</span> : null}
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
