import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Pagination · Helve Foundry
 * 1px hairline specimen folio bar prefixed by a clean Pg IBM Plex Mono marker and 35px square-cut
 * hairline cells. Active pages lock solid cadmium yellow (.ha-btn-cadmium); prev/next keys use .ha-btn-outline ha-tnum.
 */
function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return <nav role="navigation" aria-label="pagination" data-slot="pagination" className={cn("mx-auto flex w-full justify-center", className)} {...props} />
}

function PaginationContent({ className, children, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn(
        "ha-num inline-flex flex-wrap items-center gap-[4px] rounded-(--ha-ctl-r) border border-(--ha-hair) bg-(--ha-tray) p-[4px] font-ha-mono text-[12px] font-medium",
        className
      )}
      {...props}
    >
      <li
        aria-hidden
        className="ha-index hidden h-(--ha-ctl-sm) items-center border-r border-(--ha-hair) px-[10px] font-ha-mono text-[10px] text-(--ha-dim) sm:inline-flex"
      >
        PG
      </li>
      {children}
    </ul>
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
          "ha-focus ha-press inline-grid h-(--ha-ctl-sm) min-w-(--ha-ctl-sm) cursor-pointer place-items-center rounded-(--ha-ctl-r) border border-(--ha-hair) bg-card font-ha-mono text-[12px] font-medium text-foreground transition-colors duration-(--ha-quick) ease-(--ha-ease) outline-none select-none hover:border-(--ha-ink-line) hover:bg-(--ha-wash) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-disabled:pointer-events-none aria-disabled:opacity-35 data-active:border-(--ha-cadmium-line) data-active:bg-primary data-active:font-bold data-active:text-primary-foreground [&_svg]:size-[15px] [&_svg]:stroke-[1.5]",
          size === "default" && "flex gap-[6px] px-[12px]",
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
      className={cn("ha-btn-outline ha-tnum border-(--ha-ink-line) hover:bg-foreground hover:text-background", className)}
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
      className={cn("ha-btn-outline ha-tnum border-(--ha-ink-line) hover:bg-foreground hover:text-background", className)}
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
      className={cn("grid size-(--ha-ctl-sm) place-items-center border border-dashed border-(--ha-hair) bg-card/60 text-(--ha-dim) [&_svg]:size-[15px] [&_svg]:stroke-[1.5]", className)}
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
