"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { useRender } from "@base-ui/react/use-render"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/cerulean/button"

/**
 * Navbar · Cerulean Air
 * Cerulean Air 56px open sky-canvas header: 32px cerulean-to-teal gradient mark + 22px Outfit regular wordmark on the left,
 * a 52px floating white pill-rail (.ca-nav-rail) in the center whose active item flips solid ocean-ink (.ca-ink, 40px tall, 16px side padding),
 * and 44px circular chrome orbs + 40px gradient avatar on the right. Below md, links collapse into a 24px .ca-float popover.
 */

const NavbarMenuContext = React.createContext<{ close: () => void } | null>(null)

function Navbar({
  className,
  sticky = false,
  ...props
}: React.ComponentProps<"header"> & {
  /** Pin to the top on the sky-mist canvas with soft Elevation/Soft lift. */
  sticky?: boolean
}) {
  return (
    <header
      data-slot="navbar"
      data-sticky={sticky || undefined}
      className={cn(
        "flex min-h-[56px] w-full items-center gap-[16px] px-[20px] py-[14px] text-[14px] font-normal text-foreground md:px-[40px] md:py-[18px]",
        "data-sticky:sticky data-sticky:top-0 data-sticky:z-40 data-sticky:bg-background/92 data-sticky:backdrop-blur-[16px]",
        className
      )}
      {...props}
    />
  )
}

/** 32px atmospheric gradient mark + 22px Outfit Regular brand title. Renders <a> when href/render is set. */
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
          "inline-flex shrink-0 items-center gap-[10px] rounded-full font-ca-display text-[22px] leading-[1.25] font-normal tracking-[-0.005em] text-foreground outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[3px] focus-visible:outline-ring",
          className
        ),
        children: (
          <>
            <span
              data-slot="navbar-logo"
              aria-hidden="true"
              className="ca-atmos-dot grid size-[32px] place-items-center rounded-full text-[13px] font-medium [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]"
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

/** Centered 52px white floating capsule rail (.ca-nav-rail), hidden below md. */
function NavbarLinks({ className, "aria-label": ariaLabel = "Main", ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="navbar-links"
      aria-label={ariaLabel}
      className={cn("ca-nav-rail hidden h-[52px] md:inline-flex", className)}
      {...props}
    />
  )
}

/** 40px full-pill nav link inside the capsule rail; active flips to solid ocean-ink (bg-foreground text-background). */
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
          "cursor-pointer transition-[background-color,color] duration-200 ease-ca outline-none focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring [&_svg]:shrink-0 [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[16px]",
          menu
            ? "flex h-[40px] items-center gap-[10px] rounded-[14px] px-[12px] text-[14px] text-foreground hover:bg-(--ca-sunken) data-active:bg-(--ca-tint) data-active:text-(--ca-tint-ink)"
            : "inline-flex h-[40px] items-center gap-[8px] rounded-full px-[16px] text-[14px] whitespace-nowrap text-muted-foreground hover:text-foreground data-active:bg-foreground data-active:text-background",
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

/** Mobile menu trigger (44px orb below md) opening a 24px .ca-float popover panel. */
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
        render={<Button variant="outline" size="icon" className="md:hidden" />}
      >
        {open ? <X /> : <Menu />}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner side="bottom" align="end" sideOffset={10} className="z-50">
          <PopoverPrimitive.Popup
            data-slot="navbar-menu"
            className={cn(
              "ca-float grid w-[min(296px,calc(100vw-2rem))] origin-(--transform-origin) gap-[4px] p-[10px] outline-none transition-[opacity,scale] duration-200 ease-ca data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-starting-style:scale-[0.97] data-starting-style:opacity-0 motion-reduce:transition-none",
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
