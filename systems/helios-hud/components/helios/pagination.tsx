import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Pagination · Helios HUD
 * Bracketed channel index strip (.hh-brackets) with a `PG //` mono header cell and 34px (--hh-ctl) framed keys.
 * Active page locks solid tactical gold with obsidian numerals; prev/next keys use the single-chamfered .hh-raised housing.
 * Usage: <Pagination><PaginationContent><PaginationItem><PaginationPrevious href="#" /></PaginationItem>…</PaginationContent></Pagination>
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

function PaginationContent({ className, children, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn(
        "hh-brackets inline-flex flex-wrap items-center gap-(--hh-gap-led) rounded-none border-(length:--hh-frame) border-(--hh-sheet-line) bg-surface-2 p-(--hh-gap-led) font-hh-mono text-hh-ctl font-bold tabular-nums",
        className
      )}
      {...props}
    >
      <li
        aria-hidden
        className="hidden h-(--hh-ctl) items-center border-r-(length:--hh-hair) border-border pr-(--hh-pad-chip) pl-(--hh-gap-led) font-hh-mono text-hh-micro font-semibold tracking-[0.1em] uppercase text-faint sm:inline-flex"
      >
        PG //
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
          "hh-press inline-grid h-(--hh-ctl) min-w-(--hh-ctl) cursor-pointer place-items-center rounded-none border-(length:--hh-frame) border-border bg-card font-hh-mono text-hh-ctl font-semibold text-muted-foreground outline-none transition-colors duration-(--hh-quick) ease-hh select-none hover:border-primary hover:bg-surface-2 hover:text-foreground focus-visible:outline-(length:--hh-frame) focus-visible:outline-dashed focus-visible:outline-primary aria-disabled:pointer-events-none aria-disabled:opacity-35 data-active:border-(--hh-em-border) data-active:bg-primary data-active:text-primary-foreground [&_svg:not([class*='size-'])]:size-3.5",
          size === "default" && "flex gap-(--hh-gap-led) px-(--hh-pad-chip) tracking-[0.08em] uppercase",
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
      className={cn("hh-raised text-foreground hover:text-(--hh-brand-text)", className)}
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
      className={cn("hh-raised text-foreground hover:text-(--hh-brand-text)", className)}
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
      className={cn(
        "flex size-(--hh-ctl) items-center justify-center rounded-none border-(length:--hh-hair) border-dashed border-border bg-card/60 text-faint [&_svg:not([class*='size-'])]:size-3.5",
        className
      )}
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
