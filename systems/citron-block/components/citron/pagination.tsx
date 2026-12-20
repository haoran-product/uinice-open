import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Pagination · Citron Block
 * 40×40px neo-brutal page blocks measured from the kit: 4px gap, 5px radius, 2px black border, 2px hard shadow
 * that sinks on hover. Active page flips to solid inverted black ink (.cb-inverted), matching the kit's active cell.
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
      className={cn("cb-figure flex items-center gap-[4px] text-[14px] leading-[20px] font-bold", className)}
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
          "cb-frame inline-grid h-(--cb-h) min-w-(--cb-h) cursor-pointer place-items-center bg-card text-foreground shadow-cb-tight transition-[translate,box-shadow,background-color] duration-(--cb-quick) ease-cb outline-none select-none hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-primary hover:text-primary-foreground hover:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground aria-disabled:pointer-events-none aria-disabled:opacity-40 data-active:bg-foreground data-active:text-background data-active:shadow-none data-active:hover:translate-none [&_svg]:stroke-[2.25] [&_svg:not([class*='size-'])]:size-[16px]",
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
    <PaginationLink aria-label="Go to previous page" size={text ? "default" : "icon"} className={className} {...props}>
      <ChevronLeft />
      {text ? <span className="hidden sm:block">{text}</span> : null}
    </PaginationLink>
  )
}

function PaginationNext({ className, text, ...props }: PaginationLinkProps & { text?: string }) {
  return (
    <PaginationLink aria-label="Go to next page" size={text ? "default" : "icon"} className={className} {...props}>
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
      className={cn("flex size-(--cb-h-sm) items-center justify-center text-ink-dim [&_svg:not([class*='size-'])]:size-[16px]", className)}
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
