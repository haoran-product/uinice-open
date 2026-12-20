import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Pagination · Terracotta Linen
 * 32px 8px-radius square cells (matching default icon buttons) with JetBrains Mono tabular page numbers;
 * active page carries a 0.5px terracotta border over soft terracotta wash, inactive cells hover in warm stone.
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
      className={cn("tl-pager-list", className)}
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

/** One 32px page cell. Renders an `<a>`; pass `render={<Link href="…" />}` or `render={<button />}` to change it. */
function PaginationLink({ className, isActive, disabled, size = "icon", render, ...props }: PaginationLinkProps) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        "aria-current": isActive ? "page" : undefined,
        "aria-disabled": disabled || undefined,
        tabIndex: disabled ? -1 : undefined,
        className: cn(
          "tl-focus inline-grid h-(--tl-h-md) min-w-[32px] cursor-pointer place-items-center rounded-(--tl-r-ctrl) border-(length:--tl-hair-w) border-transparent text-(--tl-ink-2) transition-[background-color,border-color,color] duration-(--tl-quick) ease-(--tl-ease) outline-none select-none hover:bg-(--tl-stone) hover:text-foreground aria-disabled:pointer-events-none aria-disabled:opacity-40 data-active:border-primary/45 data-active:bg-(--tl-wash) data-active:font-semibold data-active:text-(--tl-wash-ink) [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]",
          size === "default" && "flex gap-[4px] px-(--tl-pad-ctrl) font-tl-sans text-(length:--tl-text-sm)",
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
      className={cn("flex size-[32px] items-center justify-center text-(--tl-ink-3) [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[16px]", className)}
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
