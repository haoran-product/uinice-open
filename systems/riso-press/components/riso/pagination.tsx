import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Pagination · Riso Press
 * Square-cut folio sheet strip: 30px cells (.dr-plate) set in 11px mono +18% tabular numerals;
 * the active sheet stamps solid drum-1 ink with a 2px blue plate (.dr-ink).
 * <Pagination><PaginationContent><PaginationItem><PaginationPrevious href="#1" /></PaginationItem><PaginationItem><PaginationLink isActive href="#1">1</PaginationLink></PaginationItem></PaginationContent></Pagination>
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
      className={cn("dr-num flex items-center gap-[6px] text-[11px] font-bold", className)}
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
          "inline-grid h-(--dr-ctl-h-sm) min-w-(--dr-ctl-h-sm) cursor-pointer place-items-center rounded-none font-dr-mono text-[11px] font-bold tracking-[0.12em] uppercase outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dr-ink-blue) aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg:not([class*='size-'])]:size-[12px]",
          isActive ? "dr-ink" : "dr-plate",
          size === "default" && "flex gap-[6px] px-[12px] tracking-[0.18em]",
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
      className={cn("flex size-(--dr-ctl-h-sm) items-center justify-center text-muted-foreground [&_svg:not([class*='size-'])]:size-[12px]", className)}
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
