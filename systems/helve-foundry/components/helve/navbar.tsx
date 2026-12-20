"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { useRender } from "@base-ui/react/use-render"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/helve/button"

/**
 * Navbar · Helve Foundry
 * Flat 58px Swiss foundry header (--ha-nav-h) with crisp 1px neutral bottom hairline (--ha-hair),
 * cadmium foundry square monogram + upright Archivo wordmark, 28px spaced links with subtle active ink highlight,
 * 20px hairline action divider, and a clean .ha-menu-panel mobile popover.
 */

const NavbarMenuContext = React.createContext<{ close: () => void } | null>(null)

function Navbar({
  className,
  sticky = false,
  ...props
}: React.ComponentProps<"header"> & {
  /** Pin to the top on archival paper with a crisp 1px neutral bottom hairline. */
  sticky?: boolean
}) {
  return (
    <header
      data-slot="navbar"
      data-sticky={sticky || undefined}
      className={cn(
        "flex min-h-(--ha-nav-h) w-full items-center gap-[16px] ha-hair-b bg-card px-[20px] py-[10px] font-ha-sans text-[14px] text-foreground shadow-none md:gap-[24px] md:px-[32px]",
        "data-sticky:sticky data-sticky:top-0 data-sticky:z-40",
        className
      )}
      {...props}
    />
  )
}

/** Flat cadmium monogram stamp + upright Archivo display wordmark. */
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
          "inline-flex shrink-0 items-center gap-[10px] rounded-(--ha-ctl-r) font-ha-display text-[18px] leading-none font-bold tracking-[-0.03em] text-foreground outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
          className
        ),
        children: (
          <>
            <span
              data-slot="navbar-logo"
              aria-hidden="true"
              className="inline-grid size-[28px] place-items-center rounded-(--ha-ctl-r) bg-primary font-ha-mono text-[12px] font-bold text-primary-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[15px]"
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

/** Desktop link row spaced 28px apart, hidden below md. */
function NavbarLinks({ className, "aria-label": ariaLabel = "Main", ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="navbar-links"
      aria-label={ariaLabel}
      className={cn("hidden items-center gap-[28px] md:flex", className)}
      {...props}
    />
  )
}

/** Calm 14px navigation link with refined 1px carbon underline on active; clean tray highlight inside NavbarMenu. */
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
          "cursor-pointer text-[14px] leading-none font-medium tracking-[-0.01em] text-muted-foreground transition-colors duration-(--ha-quick) ease-ha outline-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary data-active:font-semibold data-active:text-foreground",
          menu
            ? "flex h-[34px] items-center rounded-(--ha-ctl-r) px-[10px] text-[14px] hover:bg-(--ha-tray) data-active:bg-foreground data-active:text-background"
            : "inline-flex h-[32px] items-center border-b border-transparent whitespace-nowrap hover:border-(--ha-ink-line) data-active:border-foreground",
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
  return (
    <div
      data-slot="navbar-actions"
      className={cn(
        "relative flex items-center gap-[8px] md:pl-[16px] md:before:mr-[8px] md:before:h-[20px] md:before:w-px md:before:bg-(--ha-hair) md:before:content-['']",
        className
      )}
      {...props}
    />
  )
}

/** Mobile navigation popover framed in 1px hairline (.ha-menu-panel). */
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
        render={<Button variant="outline" size="icon-sm" className="md:hidden" />}
      >
        {open ? <X /> : <Menu />}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner side="bottom" align="end" sideOffset={8} className="z-50">
          <PopoverPrimitive.Popup
            data-slot="navbar-menu"
            className={cn(
              "ha-menu-panel grid w-[min(264px,calc(100vw-32px))] origin-(--transform-origin) outline-none transition-[opacity,scale] duration-(--ha-quick) ease-ha data-ending-style:scale-[.98] data-ending-style:opacity-0 data-starting-style:scale-[.98] data-starting-style:opacity-0 motion-reduce:transition-none",
              className
            )}
          >
            <div aria-hidden className="mb-[4px] flex items-center justify-between ha-hair-b px-[10px] py-[6px]">
              <span className="ha-meta text-(--ha-dim)">{label}</span>
              <span className="ha-index">Nav</span>
            </div>
            <nav aria-label={label} className="grid gap-[2px]">
              <NavbarMenuContext.Provider value={ctx}>{children}</NavbarMenuContext.Provider>
            </nav>
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { Navbar, NavbarBrand, NavbarLinks, NavbarLink, NavbarSpacer, NavbarActions, NavbarMenu }
