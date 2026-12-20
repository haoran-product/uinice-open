"use client"

/**
 * Navbar · Linen Echo
 * 52px studio header bar over pure white canvas with a 7.5% hairline bottom divider, 32px
 * 8px-radius navigation items, 10px-radius outline utility controls, and a 6-layer floating sheet.
 */

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { useRender } from "@base-ui/react/use-render"
import { MenuIcon, XIcon } from "lucide-react"

import { Button } from "@/components/linen/button"
import { cn } from "@/lib/utils"

function Navbar({
  className,
  sticky = true,
  ...props
}: React.ComponentProps<"header"> & { sticky?: boolean }) {
  return (
    <header
      data-slot="navbar"
      className={cn(
        "le-topbar z-30 flex w-full items-center gap-[12px] px-[20px] font-le-sans",
        sticky && "sticky top-0",
        className
      )}
      {...props}
    />
  )
}

function NavbarBrand({
  className,
  render,
  ...props
}: useRender.ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(
          "le-focus inline-flex shrink-0 items-center gap-[8px] rounded-[8px] px-[4px] py-[4px] font-le-display text-[16px] leading-[22px] font-medium tracking-[-0.12px] text-foreground",
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "navbar-brand" },
  })
}

function NavbarLinks({
  className,
  "aria-label": ariaLabel = "Primary navigation",
  ...props
}: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="navbar-links"
      aria-label={ariaLabel}
      className={cn("hidden items-center gap-[4px] md:inline-flex", className)}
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
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        "aria-current": active ? "page" : undefined,
        className: cn("le-nav-link le-focus", className),
      },
      props
    ),
    render,
    state: { slot: "navbar-link", active },
  })
}

function NavbarSpacer({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="navbar-spacer" className={cn("flex-1", className)} {...props} />
}

function NavbarActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="navbar-actions"
      className={cn("flex shrink-0 items-center gap-[6px]", className)}
      {...props}
    />
  )
}

function NavbarMenu({
  className,
  children,
  label = "Toggle navigation",
}: {
  className?: string
  children: React.ReactNode
  label?: string
}) {
  const [open, setOpen] = React.useState(false)

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger
        render={
          <Button
            variant="outline"
            size="icon-sm"
            aria-label={label}
            className="md:hidden"
          />
        }
      >
        {open ? <XIcon /> : <MenuIcon />}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner side="bottom" align="end" sideOffset={8}>
          <PopoverPrimitive.Popup
            data-slot="navbar-menu"
            className={cn("le-menu-surface min-w-[220px]", className)}
          >
            {children}
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export {
  Navbar,
  NavbarBrand,
  NavbarLinks,
  NavbarLink,
  NavbarSpacer,
  NavbarActions,
  NavbarMenu,
}
