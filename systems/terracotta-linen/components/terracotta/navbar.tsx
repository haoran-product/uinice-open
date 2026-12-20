"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { useRender } from "@base-ui/react/use-render"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/terracotta/button"

/**
 * Navbar · Terracotta Linen
 * Full-width 64px top bar matching the fullscreen app header: flat warm linen surface with a 0.5px bottom hairline,
 * 28px rounded-[8px] brand mark, 14px secondary-ink links (semibold foreground + bottom terracotta underline when active),
 * and hairline action controls. Below md, links collapse into a 12px-radius floating popover (0 2px 8px shadow).
 */

const NavbarMenuContext = React.createContext<{ close: () => void } | null>(null)

function Navbar({
  className,
  sticky = false,
  ...props
}: React.ComponentProps<"header"> & {
  /** Pin to the top on solid warm linen with a 0.5px bottom hairline. */
  sticky?: boolean
}) {
  return (
    <header
      data-slot="navbar"
      data-sticky={sticky || undefined}
      className={cn(
        "flex min-h-[64px] w-full items-center gap-[16px] border-b-[0.5px] border-(--tl-hair) bg-(--tl-linen) px-[16px] py-[12px] text-[14px] leading-[1.4] text-foreground md:gap-[24px] md:px-[24px]",
        "data-sticky:sticky data-sticky:top-0 data-sticky:z-40",
        className
      )}
      {...props}
    />
  )
}

/** Brand mark + title. Renders an <a> when `href` is set; pass `render={<Link href="/" />}` for Next.js. */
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
          "tl-focus inline-flex shrink-0 items-center gap-[10px] rounded-[8px] text-[15px] leading-[1.4] font-semibold tracking-normal text-foreground outline-none",
          className
        ),
        children: (
          <>
            <span
              data-slot="navbar-logo"
              aria-hidden="true"
              className="grid size-[28px] place-items-center rounded-[8px] bg-primary text-[12px] font-semibold text-primary-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]"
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

/** Inline link strip, hidden below md (use <NavbarMenu> on small screens). */
function NavbarLinks({ className, "aria-label": ariaLabel = "Main", ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="navbar-links"
      aria-label={ariaLabel}
      className={cn("hidden items-center gap-[20px] md:flex", className)}
      {...props}
    />
  )
}

/** Nav link: 14px secondary ink, foreground on hover, terracotta underline when active. Inside <NavbarMenu> it renders as a 32px parchment row. */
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
          "tl-focus cursor-pointer text-[14px] leading-[1.4] text-(--tl-ink-2) transition-colors duration-150 ease-(--tl-ease) outline-none hover:text-foreground data-active:font-semibold data-active:text-foreground",
          menu
            ? "flex h-[32px] items-center rounded-[8px] px-[10px] hover:bg-(--tl-stone) data-active:bg-(--tl-parchment)"
            : "relative inline-flex h-[32px] items-center rounded-[6px] px-[4px] whitespace-nowrap data-active:after:absolute data-active:after:inset-x-0 data-active:after:-bottom-[16px] data-active:after:h-[2px] data-active:after:bg-primary",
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
  return <div data-slot="navbar-actions" className={cn("flex items-center gap-[8px]", className)} {...props} />
}

/** Mobile menu trigger (below md) opening links in a 12px-radius 0.5px-hairline floating popover. */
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
        render={<Button variant="secondary" size="icon" className="md:hidden" />}
      >
        {open ? <X /> : <Menu />}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner side="bottom" align="end" sideOffset={8} className="z-50">
          <PopoverPrimitive.Popup
            data-slot="navbar-menu"
            className={cn(
              "grid w-[min(272px,calc(100vw-2rem))] origin-(--transform-origin) gap-[4px] rounded-[12px] border-[0.5px] border-(--tl-hair-mid) bg-popover p-[6px] text-popover-foreground shadow-tl-float outline-none transition-[opacity,scale] duration-150 ease-(--tl-ease) data-ending-style:scale-[.98] data-ending-style:opacity-0 data-starting-style:scale-[.98] data-starting-style:opacity-0 motion-reduce:transition-none",
              className
            )}
          >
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
