"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { useRender } from "@base-ui/react/use-render"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/cyanotype/button"

/**
 * Navbar · Cyanotype Plan
 * Flat architectural blueprint navigation bar: 60px height (--hb-h-nav, 68px on wide viewports), 24px horizontal inset
 * (--hb-pad-nav), 1px hairline rule (.hb-rule), solid opaque surface (zero backdrop blur), 34px blueprint emblem (.hb-indicator)
 * with Space Grotesk title, and an .hb-overlay mobile menu drawer below md.
 *   <Navbar sticky><NavbarBrand href="/" logo={<Compass />}>Kōzō Plan</NavbarBrand>
 *     <NavbarLinks><NavbarLink href="/sheets">Sheets</NavbarLink>…</NavbarLinks><NavbarSpacer />
 *     <NavbarActions><Button variant="secondary" size="sm">Open bench</Button></NavbarActions>
 *     <NavbarMenu><NavbarLink href="/sheets">Sheets</NavbarLink>…</NavbarMenu></Navbar>
 */

const NavbarMenuContext = React.createContext<{ close: () => void } | null>(null)

function Navbar({
  className,
  sticky = false,
  ...props
}: React.ComponentProps<"header"> & {
  /** Pin to the top with a solid blueprint surface and a 0.5px architectural divider. */
  sticky?: boolean
}) {
  return (
    <header
      data-slot="navbar"
      data-sticky={sticky || undefined}
      className={cn(
        "hb-rule flex min-h-(--hb-h-nav) w-full items-center gap-(--hb-gap-node) bg-card px-[16px] py-[10px] text-[14px] leading-[20px] font-medium text-foreground md:min-h-[68px] md:gap-(--hb-gap-block) md:px-(--hb-pad-nav)",
        "data-sticky:sticky data-sticky:top-0 data-sticky:z-40 data-sticky:bg-card",
        className
      )}
      {...props}
    />
  )
}

/** Circular 36px blueprint indicator logo + Space Grotesk product name. */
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
          "font-hb-display inline-flex shrink-0 items-center gap-(--hb-gap-tight) rounded-(--hb-r-ctl) text-[16px] leading-none font-bold tracking-[-0.02em] text-foreground outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-2 focus-visible:outline-primary",
          className
        ),
        children: (
          <>
            <span
              data-slot="navbar-logo"
              aria-hidden="true"
              className="hb-indicator size-(--hb-h-ind) border border-primary bg-primary text-[12px] font-bold text-primary-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4"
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

/** Inline link row, hidden below md (use <NavbarMenu> there). */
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

/** A nav link. Active links lock with full-perimeter .hb-selected styling (never a left bar). */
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
          "cursor-pointer border border-transparent text-muted-foreground transition-[background-color,border-color,color] duration-140 ease-(--hb-ease) outline-none hover:border-(--hb-hair) hover:bg-(--hb-well)/70 hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-offset-[-1.5px] focus-visible:outline-primary data-active:border-primary data-active:bg-(--hb-select) data-active:text-(--hb-select-ink)",
          menu
            ? "flex h-(--hb-h-ind) items-center rounded-(--hb-r-ctl) px-[12px] text-[14px]"
            : "inline-flex h-(--hb-h-sm) items-center rounded-(--hb-r-ctl) px-[12px] text-[13px] whitespace-nowrap",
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
  return <div data-slot="navbar-actions" className={cn("flex items-center gap-(--hb-gap-tight)", className)} {...props} />
}

/** Mobile menu: a menu button (below md only) that opens the links in an .hb-overlay panel. */
function NavbarMenu({
  className,
  children,
  label = "Menu",
}: {
  className?: string
  children: React.ReactNode
  /** Accessible name for the menu button. */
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
        <PopoverPrimitive.Positioner side="bottom" align="end" sideOffset={8} className="z-50">
          <PopoverPrimitive.Popup
            data-slot="navbar-menu"
            className={cn(
              "hb-overlay grid w-[min(288px,calc(100vw-2rem))] origin-(--transform-origin) gap-[4px] p-[8px] outline-none transition-[opacity,scale] duration-140 ease-(--hb-ease) data-ending-style:scale-[.98] data-ending-style:opacity-0 data-starting-style:scale-[.98] data-starting-style:opacity-0 motion-reduce:transition-none",
              className
            )}
          >
            <nav aria-label={label} className="grid gap-[4px]">
              <NavbarMenuContext.Provider value={ctx}>{children}</NavbarMenuContext.Provider>
            </nav>
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { Navbar, NavbarBrand, NavbarLinks, NavbarLink, NavbarSpacer, NavbarActions, NavbarMenu }
