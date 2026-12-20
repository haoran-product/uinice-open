"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { useRender } from "@base-ui/react/use-render"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/helios/button"

/**
 * Navbar · Helios HUD
 * Tactical HUD status bar and channel tab strip: 1.5px bottom instrument frame, double-chamfered brand emblem,
 * 34px (--hh-ctl) Azeret Mono uppercase channel links with a 3px gold active bottom rail and [ BRACKET ] markers,
 * and an unclipped bracketed popover drawer below md.
 * Usage: <Navbar sticky><NavbarBrand href="/">HELIOS</NavbarBrand><NavbarLinks><NavbarLink active>Ops</NavbarLink></NavbarLinks><NavbarSpacer /><NavbarActions>…</NavbarActions></Navbar>
 */
const NavbarMenuContext = React.createContext<{ close: () => void } | null>(null)

function Navbar({
  className,
  sticky = false,
  ...props
}: React.ComponentProps<"header"> & {
  sticky?: boolean
}) {
  return (
    <header
      data-slot="navbar"
      data-sticky={sticky || undefined}
      className={cn(
        "flex min-h-[48px] w-full items-center gap-(--hh-gap-chip) border-b-(length:--hh-frame) border-(--hh-sheet-line) bg-sidebar px-(--hh-pad-chip) py-(--hh-gap-led) font-hh-mono text-hh-ctl tracking-[0.06em] uppercase text-foreground md:gap-(--hh-pad-tile) md:px-(--hh-pad-tile)",
        "data-sticky:sticky data-sticky:top-0 data-sticky:z-40",
        className
      )}
      {...props}
    />
  )
}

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
          "inline-flex shrink-0 items-center gap-(--hh-gap-led) font-hh-display text-hh-read font-bold tracking-[0.06em] uppercase text-foreground outline-none focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary",
          className
        ),
        children: (
          <>
            <span
              data-slot="navbar-logo"
              aria-hidden="true"
              className="hh-primary grid size-(--hh-ctl-sm) place-items-center text-hh-ctl font-bold [&_svg:not([class*='size-'])]:size-3.5"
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

function NavbarLinks({ className, "aria-label": ariaLabel = "Main", ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="navbar-links"
      aria-label={ariaLabel}
      className={cn("hidden items-center border-l-(length:--hh-hair) border-border pl-(--hh-gap-led) md:flex", className)}
      {...props}
    />
  )
}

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
          "cursor-pointer rounded-none font-hh-mono text-hh-ctl font-semibold tracking-[0.06em] uppercase text-muted-foreground transition-colors duration-(--hh-quick) ease-hh outline-none hover:text-foreground focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary data-active:text-(--hh-brand-text)",
          menu
            ? "flex h-(--hh-ctl) items-center border-(length:--hh-frame) border-transparent px-(--hh-pad-chip) hover:bg-surface-2 data-active:border-primary data-active:bg-soft data-active:font-bold data-active:before:mr-1 data-active:before:opacity-60 data-active:before:content-['['] data-active:after:ml-1 data-active:after:opacity-60 data-active:after:content-[']']"
            : "inline-flex h-(--hh-ctl) items-center border-b-(length:--hh-rail) border-transparent px-(--hh-pad-chip) whitespace-nowrap hover:bg-surface-2 data-active:border-primary data-active:bg-soft/60 data-active:before:mr-1 data-active:before:opacity-60 data-active:before:content-['['] data-active:after:ml-1 data-active:after:opacity-60 data-active:after:content-[']']",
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
  return <div data-slot="navbar-actions" className={cn("flex shrink-0 items-center gap-(--hh-gap-led)", className)} {...props} />
}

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
        render={<Button variant="outline" size="icon-sm" className="md:hidden" />}
      >
        {open ? <X /> : <Menu />}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner side="bottom" align="end" sideOffset={6} className="z-50">
          <PopoverPrimitive.Popup
            data-slot="navbar-menu"
            className={cn(
              "hh-brackets grid w-[min(272px,calc(100vw-2rem))] origin-(--transform-origin) gap-(--hh-gap-led) rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-popover p-(--hh-gap-led) text-popover-foreground shadow-hh-overlay outline-none transition-[opacity,scale] duration-(--hh-quick) ease-hh data-ending-style:scale-[.98] data-ending-style:opacity-0 data-starting-style:scale-[.98] data-starting-style:opacity-0 motion-reduce:transition-none",
              className
            )}
          >
            <NavbarMenuContext.Provider value={ctx}>{children}</NavbarMenuContext.Provider>
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { Navbar, NavbarBrand, NavbarLinks, NavbarLink, NavbarSpacer, NavbarActions, NavbarMenu }
