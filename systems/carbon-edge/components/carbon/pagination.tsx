import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Pagination · Carbon Edge
 * Measured IBM Carbon v11 Pagination strip: 0px razor-sharp 40px page cells separated by 1px vertical rules with tabular mono figures; active page locks to selected layer fill with a 2px bottom IBM Blue indicator.
 *   <Pagination><PaginationContent><PaginationItem><PaginationPrevious href="?p=1" /></PaginationItem>
 *   <PaginationItem><PaginationLink href="?p=2" isActive>2</PaginationLink></PaginationItem>…</PaginationContent></Pagination>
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
      className={cn("ce-num inline-flex items-center divide-x divide-(--ce-rule) rounded-none border border-(--ce-rule) bg-(--ce-layer-01) font-ce-mono text-[14px] leading-[18px] tracking-[0.16px] tabular-nums", className)}
      {...props}
    />
  )
}

function PaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

type PaginationLinkProps = useRender.ComponentProps<"a"> & {
  isActive?: boolean
  /** Greys the cell out and removes it from pointer and tab order (e.g. Previous on page 1). */
  disabled?: boolean
  /** "default" widens the cell for text labels. */
  size?: "icon" | "default"
}

/** One sharp 40px Carbon page cell. */
function PaginationLink({ className, isActive, disabled, size = "icon", render, ...props }: PaginationLinkProps) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        "aria-current": isActive ? "page" : undefined,
        "aria-disabled": disabled || undefined,
        tabIndex: disabled ? -1 : undefined,
        className: cn(
          "ce-focus ce-motion inline-grid h-(--ce-ctl-md) min-w-(--ce-ctl-md) cursor-pointer place-items-center rounded-none border-b border-b-transparent text-(--ce-ink-secondary) outline-none select-none hover:bg-(--ce-layer-hover) hover:text-foreground aria-disabled:pointer-events-none aria-disabled:opacity-35 data-active:border-b-foreground data-active:bg-(--ce-layer-selected) data-active:font-semibold data-active:text-foreground [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-4",
          size === "default" && "flex gap-2 px-4 font-ce-sans",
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
      className={cn("flex size-(--ce-ctl-md) items-center justify-center text-(--ce-ink-helper) [&_svg:not([class*='size-'])]:size-4", className)}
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
