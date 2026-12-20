"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { useRender } from "@base-ui/react/use-render"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/citron/button"

/**
 * Navbar · Citron Block
 * Neo-brutal top bar: 2px solid black bottom rule on opaque cream/olive paper, 36px square 5px-radius citron
 * stamp logo with hard 2px shadow, bold 14px navigation blocks that frame in citron when active, and a
 * hard-shadowed mobile popover menu (.cb-overlay).
 */

const NavbarMenuContext = React.createContext<{ close: () => void } | null>(null)

function Navbar({
  className,
  sticky = false,
  ...props
}: React.ComponentProps<"header"> & {
  /** Pin to the top on solid paper with a 2px black bottom rule. */
  sticky?: boolean
}) {
  return (
    <header
      data-slot="navbar"
      data-sticky={sticky || undefined}
      className={cn(
        "flex min-h-[64px] w-full items-center gap-[12px] border-b-2 border-border bg-background px-[16px] py-[12px] text-[14px] leading-[20px] font-bold text-foreground md:gap-[20px] md:px-[32px]",
        "data-sticky:sticky data-sticky:top-0 data-sticky:z-40",
        className
      )}
      {...props}
    />
  )
}

/** 36px citron stamp block with 2px black border & 2px shadow + bold wordmark. */
function NavbarBrand({
  className,
  logo,
  href,
  render,
  children,
  ...props
}: useRender.ComponentProps<"a"> & { logo?: React.ReactNode }) {
  return useRender({
    defaultTagName: href || render ? "a" : "span",
    props: mergeProps<"a">(
      {
        href,
        className: cn(
          "inline-flex shrink-0 items-center gap-[10px] rounded-(--cb-radius) text-[18px] leading-[24px] font-extrabold tracking-[-0.02em] text-foreground outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
          className
        ),
        children: (
          <>
            <span
              data-slot="navbar-logo"
              aria-hidden="true"
              className="grid size-(--cb-h-sm) place-items-center rounded-(--cb-radius) border-2 border-border bg-primary text-[14px] font-extrabold text-primary-foreground shadow-cb-tight [&_svg]:stroke-[2] [&_svg:not([class*='size-'])]:size-[18px]"
            >
              {logo}
            </span>
            {children}
          </>
        ),
      },
      props
    ),
    render,
    state: { slot: "navbar-brand" },
  })
}

/** Desktop navigation bar group, hidden below md. */
function NavbarLinks({ className, "aria-label": ariaLabel = "Main", ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="navbar-links"
      aria-label={ariaLabel}
      className={cn("hidden items-center gap-[8px] md:flex", className)}
      {...props}
    />
  )
}

/** Bold nav link: transparent at rest, framed citron block when active or hovered. */
function NavbarLink({
  className,
  active = false,
  render,
  ...props
}: useRender.ComponentProps<"a"> & { active?: boolean }) {
  const menu = React.useContext(NavbarMenuContext)
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        "aria-current": active ? "page" : undefined,
        onClick: () => menu?.close(),
        className: cn(
          "cursor-pointer rounded-(--cb-radius) border-2 border-transparent text-[14px] leading-[20px] font-bold text-ink-dim transition-colors outline-none hover:border-border hover:bg-citron-tint hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground data-active:border-border data-active:bg-primary data-active:text-primary-foreground",
          menu
            ? "flex h-(--cb-h) items-center px-[12px] data-active:shadow-cb-tight"
            : "inline-flex h-(--cb-h-sm) items-center px-[12px] whitespace-nowrap data-active:shadow-cb-tight",
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "navbar-link", active },
  })
}

function NavbarSpacer({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="navbar-spacer" aria-hidden="true" className={cn("flex-1", className)} {...props} />
}

function NavbarActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="navbar-actions" className={cn("flex items-center gap-[10px]", className)} {...props} />
}

/** Mobile menu trigger (below md) opening a hard-shadowed neo-brutal popover (.cb-overlay). */
function NavbarMenu({
  className,
  children,
  label = "Menu",
}: {
  className?: string
  children: React.ReactNode
  label?: string
}) {
  const [open, setOpen] = React.useState(false)
  const ctx = React.useMemo(() => ({ close: () => setOpen(false) }), [])
  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger
        data-slot="navbar-menu-trigger"
        aria-label={open ? `Close ${label.toLowerCase()}` : label}
        render={<Button variant="secondary" size="icon-sm" className="md:hidden" />}
      >
        {open ? <X /> : <Menu />}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner side="bottom" align="end" sideOffset={10} className="z-50">
          <PopoverPrimitive.Popup
            data-slot="navbar-menu"
            className={cn(
              "cb-overlay grid w-[min(280px,calc(100vw-32px))] origin-(--transform-origin) gap-[6px] p-[8px] outline-none transition-[opacity,translate] duration-(--cb-quick) ease-cb data-ending-style:-translate-y-[4px] data-ending-style:opacity-0 data-starting-style:-translate-y-[4px] data-starting-style:opacity-0 motion-reduce:transition-none",
              className
            )}
          >
            <nav aria-label={label} className="grid gap-[6px]">
              <NavbarMenuContext.Provider value={ctx}>{children}</NavbarMenuContext.Provider>
            </nav>
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { Navbar, NavbarBrand, NavbarLinks, NavbarLink, NavbarSpacer, NavbarActions, NavbarMenu }
