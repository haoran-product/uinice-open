"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { useRender } from "@base-ui/react/use-render"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/carbon/button"

/**
 * Navbar · Carbon Edge
 * Measured 48px IBM Carbon v11 UI Shell Header (.ce-shell-header) in Carbon Gray 100 (#161616) with 1px Gray 80 bottom divider, full-height 48px navigation links (.ce-shell-link) carrying a 3px bottom IBM Blue active bar, and flush 0px mobile panel.
 *   <Navbar sticky><NavbarBrand href="/" logo={<Grid2x2 />}>Meridian Clearing</NavbarBrand>
 *     <NavbarLinks><NavbarLink href="/docs">Docs</NavbarLink>…</NavbarLinks><NavbarSpacer />
 *     <NavbarActions><Button variant="secondary" size="sm">Start free</Button></NavbarActions>
 *     <NavbarMenu><NavbarLink href="/docs">Docs</NavbarLink>…</NavbarMenu></Navbar>
 */

const NavbarMenuContext = React.createContext<{ close: () => void } | null>(null)

function Navbar({
  className,
  sticky = false,
  ...props
}: React.ComponentProps<"header"> & {
  /** Pin the 48px UI Shell header to the top of the viewport. */
  sticky?: boolean
}) {
  return (
    <header
      data-slot="navbar"
      data-sticky={sticky || undefined}
      className={cn(
        "ce-shell-header flex h-(--ce-shell-h) w-full items-stretch px-4 text-[14px] leading-[18px] font-normal tracking-[0.16px]",
        "data-sticky:sticky data-sticky:top-0 data-sticky:z-40 data-sticky:shadow-ce-shell",
        className
      )}
      {...props}
    />
  )
}

/** UI Shell brand prefix + product name, flush inside the 48px dark header bar. */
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
          "ce-focus inline-flex h-full shrink-0 items-center gap-2 pr-6 text-[14px] leading-[18px] font-semibold tracking-[0.16px] text-(--ce-shell-fg) outline-none",
          className
        ),
        children: (
          <>
            <span
              data-slot="navbar-logo"
              aria-hidden="true"
              className="grid size-6 place-items-center rounded-none bg-primary text-[12px] font-semibold text-primary-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4"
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

/** Full-height 48px inline header link strip with a 1px vertical divider from the brand slot. */
function NavbarLinks({ className, "aria-label": ariaLabel = "Main", ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="navbar-links"
      aria-label={ariaLabel}
      className={cn(
        "hidden h-full items-stretch border-l border-(--ce-shell-border) pl-2 md:flex",
        className
      )}
      {...props}
    />
  )
}

/** 48px UI Shell header link with 3px bottom IBM Blue active indicator; switches to 32px Blue 10 tinted row inside NavbarMenu. */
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
          "ce-focus cursor-pointer outline-none",
          menu
            ? cn(
                "flex h-(--ce-row-sm) items-center px-4 text-[14px] leading-[18px] tracking-[0.16px] text-(--ce-ink-secondary) hover:bg-(--ce-layer-hover) hover:text-foreground",
                active && "ce-nav-active"
              )
            : "ce-shell-link whitespace-nowrap",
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
  return <div data-slot="navbar-actions" className={cn("flex items-center gap-2", className)} {...props} />
}

/** Mobile menu trigger (48px square shell action) opening a sharp 0px Carbon floating menu below md. */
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
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            className="text-(--ce-shell-fg) hover:bg-(--ce-shell-hover) md:hidden"
          />
        }
      >
        {open ? <X /> : <Menu />}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner side="bottom" align="end" sideOffset={0} className="z-50">
          <PopoverPrimitive.Popup
            data-slot="navbar-menu"
            className={cn(
              "ce-float grid w-[min(256px,calc(100vw-2rem))] origin-(--transform-origin) py-2 outline-none transition-opacity duration-110 ease-ce data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
              className
            )}
          >
            <nav aria-label={label} className="grid">
              <NavbarMenuContext.Provider value={ctx}>{children}</NavbarMenuContext.Provider>
            </nav>
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { Navbar, NavbarBrand, NavbarLinks, NavbarLink, NavbarSpacer, NavbarActions, NavbarMenu }
