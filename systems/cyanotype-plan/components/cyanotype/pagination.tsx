import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Pagination · Cyanotype Plan
 * Blueprint sheet index bar housed inside a recessed .hb-tray: 30px IBM Plex Mono cells (--hb-h-sm, 4px radius)
 * where the current sheet fills solid primary blueprint ink with AAA contrast.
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
      className={cn("hb-tray gap-[4px] p-[4px] hb-num font-hb-mono text-[12px] font-semibold", className)}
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
  /** Kept for shadcn compatibility; "default" widens the cell for text labels. */
  size?: "icon" | "default"
}

/** One sheet index cell. Renders an `<a>`; pass `render={<Link href="…" />}` or `render={<button />}` to change it. */
function PaginationLink({ className, isActive, disabled, size = "icon", render, ...props }: PaginationLinkProps) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        "aria-current": isActive ? "page" : undefined,
        "aria-disabled": disabled || undefined,
        tabIndex: disabled ? -1 : undefined,
        className: cn(
          "hb-press inline-grid h-(--hb-h-sm) min-w-(--hb-h-sm) cursor-pointer place-items-center rounded-(--hb-r-ctl) border border-transparent text-muted-foreground outline-none transition-[background-color,border-color,color] duration-(--hb-quick) ease-(--hb-ease) select-none hover:border-(--hb-rule) hover:bg-card hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-offset-[-1.5px] focus-visible:outline-primary aria-disabled:pointer-events-none aria-disabled:opacity-35 data-active:hb-action data-active:border-primary [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[14px]",
          size === "default" && "flex gap-(--hb-gap-tight) px-(--hb-pad-btn) font-hb-mono text-[11px] ",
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
      className={cn("flex size-(--hb-h-sm) items-center justify-center text-(--hb-ink-dim) [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[14px]", className)}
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
