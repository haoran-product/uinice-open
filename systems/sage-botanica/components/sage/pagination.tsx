import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Pagination · Sage Botanica
 * Botanical page tray (`rounded-[14px] bg-(--sb-dew)/70 p-[4px]`): 38px `10px`-radius squircle page buttons in
 * Outfit tabular numerals where the active page fills solid herbal sage with a Sage Botanica `15×2px` base stem dash.
 */
function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  )
}

function PaginationContent({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn(
        "inline-flex items-center gap-[5px] rounded-[14px] bg-(--sb-dew)/75 p-[4px] font-sb-display text-[13px] font-semibold tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function PaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

type PaginationLinkProps = useRender.ComponentProps<"a"> & {
  isActive?: boolean
  disabled?: boolean
  size?: "icon" | "default"
}

function PaginationLink({ className, isActive, disabled, size = "icon", render, ...props }: PaginationLinkProps) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        "aria-current": isActive ? "page" : undefined,
        "aria-disabled": disabled || undefined,
        tabIndex: disabled ? -1 : undefined,
        className: cn(
          "sb-press relative inline-grid h-[38px] min-w-[38px] cursor-pointer place-items-center rounded-[10px] bg-transparent text-(--sb-mist) transition-[color,background-color,transform] duration-[180ms] ease-(--sb-ease) outline-none select-none hover:bg-(--sb-leaf) hover:text-(--sb-brand-text) focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring aria-disabled:pointer-events-none aria-disabled:opacity-35 data-active:bg-primary data-active:text-primary-foreground data-active:hover:bg-(--sb-brand-hover) data-active:after:absolute data-active:after:bottom-[4px] data-active:after:left-1/2 data-active:after:h-[2px] data-active:after:w-[14px] data-active:after:-translate-x-1/2 data-active:after:rounded-full data-active:after:bg-primary-foreground/75 [&_svg]:stroke-[1.75] [&_svg:not([class*='size-'])]:size-[16px]",
          size === "default" && "flex gap-[6px] px-[14px]",
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "pagination-link", active: Boolean(isActive) },
    stateAttributesMapping: { active: (v) => (v ? { "data-active": "" } : null) },
  })
}

function PaginationPrevious({ className, text, ...props }: PaginationLinkProps & { text?: string }) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size={text ? "default" : "icon"}
      className={cn("bg-(--sb-leaf) text-(--sb-brand-text) hover:bg-(--sb-scoop)", className)}
      {...props}
    >
      <ChevronLeft />
      {text ? <span className="hidden sm:block">{text}</span> : null}
    </PaginationLink>
  )
}

function PaginationNext({ className, text, ...props }: PaginationLinkProps & { text?: string }) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size={text ? "default" : "icon"}
      className={cn("bg-(--sb-leaf) text-(--sb-brand-text) hover:bg-(--sb-scoop)", className)}
      {...props}
    >
      {text ? <span className="hidden sm:block">{text}</span> : null}
      <ChevronRight />
    </PaginationLink>
  )
}

function PaginationEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn("flex size-[38px] items-center justify-center text-(--sb-mist) [&_svg:not([class*='size-'])]:size-[15px]", className)}
      {...props}
    >
      <MoreHorizontal />
      <span className="sr-only">More pages</span>
    </span>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
}
