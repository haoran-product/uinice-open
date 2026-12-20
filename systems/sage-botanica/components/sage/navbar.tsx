"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { useRender } from "@base-ui/react/use-render"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/sage/button"

/**
 * Navbar · Sage Botanica
 * Botanical top navigation measured from Sage Botanica: 38px 12px-squircle brand tile + uppercase 18px Outfit wordmark,
 * stem-underlined navigation links (active carries a flush-left 32×2px herbal sage bar), spacer, and squircle/CTA actions.
 * Mobile menu opens a leaf-cut .sb-canopy popover with 38px sage-wash rows.
 */

const NavbarMenuContext = React.createContext<{ close: () => void } | null>(null)

function Navbar({
  className,
  sticky = false,
  ...props
}: React.ComponentProps<"header"> & {
  /** Pin to the top with a solid misty paper background and 1px vein line. */
  sticky?: boolean
}) {
  return (
    <header
      data-slot="navbar"
      data-sticky={sticky || undefined}
      className={cn(
        "flex w-full items-center gap-[14px] px-[19px] py-[16px] text-[14px] font-medium text-foreground md:gap-[24px] md:px-[32px] md:py-[20px]",
        "data-sticky:sticky data-sticky:top-0 data-sticky:z-40 data-sticky:border-b data-sticky:border-(--sb-vein) data-sticky:bg-background data-sticky:md:py-[14px]",
        className
      )}
      {...props}
    />
  )
}

/** Brand squircle + 18px bold Outfit wordmark. Renders an <a> when `href` is set; pass `render={<Link href="/" />}` for Next.js. */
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
          "inline-flex shrink-0 items-center gap-[10px] rounded-[12px] font-sb-display text-[18px] leading-none font-bold tracking-[0.02em] text-(--sb-brand-text) outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring",
          className
        ),
        children: (
          <>
            <span
              data-slot="navbar-logo"
              aria-hidden="true"
              className="grid size-[34px] place-items-center rounded-[12px] bg-primary text-[13px] font-semibold text-primary-foreground [&_svg]:stroke-[1.75] [&_svg:not([class*='size-'])]:size-[18px]"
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

/** Inline botanical stem-tab link row, hidden below md (use <NavbarMenu> on narrow screens). */
function NavbarLinks({ className, "aria-label": ariaLabel = "Main", ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="navbar-links"
      aria-label={ariaLabel}
      className={cn("hidden items-center gap-[24px] md:flex", className)}
      {...props}
    />
  )
}

/** A nav link. Quiet mist by default; active renders semibold sage with Sage Botanica's 32×2px flush-left bottom stem bar. */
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
          "relative cursor-pointer text-(--sb-mist) transition-colors duration-[180ms] ease-(--sb-ease) outline-none hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring data-active:font-semibold data-active:text-(--sb-brand-text)",
          menu
            ? "flex h-[38px] items-center rounded-[10px] px-[12px] text-[14px] hover:bg-(--sb-dew) data-active:bg-(--sb-leaf)"
            : "inline-flex min-h-[30px] items-center pb-[5px] whitespace-nowrap data-active:after:absolute data-active:after:bottom-0 data-active:after:left-0 data-active:after:h-[2px] data-active:after:w-[32px] data-active:after:rounded-full data-active:after:bg-primary",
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

/** Mobile menu: a 38px botanical squircle trigger below md that opens links inside an .sb-canopy popover. */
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
        <PopoverPrimitive.Positioner side="bottom" align="end" sideOffset={10} className="z-50">
          <PopoverPrimitive.Popup
            data-slot="navbar-menu"
            className={cn(
              "sb-canopy grid w-[min(288px,calc(100vw-2rem))] origin-(--transform-origin) gap-[4px] p-[8px] outline-none transition-[opacity,scale] duration-[180ms] ease-(--sb-ease) data-ending-style:scale-[.97] data-ending-style:opacity-0 data-starting-style:scale-[.97] data-starting-style:opacity-0 motion-reduce:transition-none",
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
