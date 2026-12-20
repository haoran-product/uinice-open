"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { useRender } from "@base-ui/react/use-render"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/riso/button"

/**
 * Navbar · Riso Press
 * Broadsheet masthead bar: 3px ink bottom rule, Antonio display brand with square 30px .dr-ink stamp mark,
 * 11px mono +18% running-head links underscored by a 3px drum-1 active bar, and a .dr-overlay mobile drawer menu.
 * <Navbar sticky><NavbarBrand href="/">Kiln & Drum</NavbarBrand><NavbarLinks><NavbarLink active href="#a">Queue</NavbarLink></NavbarLinks><NavbarSpacer /><NavbarActions>…</NavbarActions></Navbar>
 */

const NavbarMenuContext = React.createContext<{ close: () => void } | null>(null)

function Navbar({
  className,
  sticky = false,
  ...props
}: React.ComponentProps<"header"> & {
  /** Pin to top on opaque paper stock with a 3px ink rule. */
  sticky?: boolean
}) {
  return (
    <header
      data-slot="navbar"
      data-sticky={sticky || undefined}
      className={cn(
        "flex w-full items-center gap-[14px] border-b-[3px] border-(--dr-rule) bg-background px-(--dr-page-margin) py-[12px] text-[14px] text-foreground md:gap-[18px]",
        "data-sticky:sticky data-sticky:top-0 data-sticky:z-40",
        className
      )}
      {...props}
    />
  )
}

/** Square-cut 30px ink stamp mark + upright Antonio display masthead wordmark. */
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
          "dr-display inline-flex shrink-0 items-center gap-[10px] rounded-none text-[26px] text-foreground outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue)",
          className
        ),
        children: (
          <>
            {logo ? (
              <span
                data-slot="navbar-logo"
                aria-hidden="true"
                className="dr-ink grid size-(--dr-ctl-h-sm) place-items-center rounded-none font-dr-mono text-[11px] font-bold [&_svg:not([class*='size-'])]:size-[14px]"
              >
                {logo}
              </span>
            ) : null}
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

/** Desktop running-head link row, hidden below md. */
function NavbarLinks({ className, "aria-label": ariaLabel = "Main", ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="navbar-links"
      aria-label={ariaLabel}
      className={cn("hidden items-center gap-[18px] md:flex", className)}
      {...props}
    />
  )
}

/** 11px mono +18% running-head link with a 3px drum-1 active underline (or reversed ink slug inside NavbarMenu). */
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
          "cursor-pointer font-dr-mono text-[11px] leading-none font-bold tracking-[0.18em] text-muted-foreground uppercase transition-colors outline-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) data-active:text-foreground",
          menu
            ? "flex h-(--dr-row-h) items-center border-b border-foreground/30 px-[10px] last:border-b-0 hover:bg-surface-2 data-active:bg-foreground data-active:text-background"
            : "inline-flex min-h-(--dr-ctl-h-sm) items-center border-b-[3px] border-transparent py-[4px] whitespace-nowrap hover:border-foreground/40 data-active:border-primary",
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

/** Mobile proof popover framed in 2px soy ink with a 3px federal blue misregistration plate. */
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
        <PopoverPrimitive.Positioner side="bottom" align="end" sideOffset={8} className="z-50">
          <PopoverPrimitive.Popup
            data-slot="navbar-menu"
            className={cn(
              "dr-overlay grid w-[min(280px,calc(100vw-32px))] origin-(--transform-origin) rounded-none p-[8px] outline-none transition-[opacity,scale] duration-(--dr-quick) ease-dr data-ending-style:scale-[.98] data-ending-style:opacity-0 data-starting-style:scale-[.98] data-starting-style:opacity-0 motion-reduce:transition-none",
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
