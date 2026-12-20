import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Pagination · Cerulean Air
 * Cerulean Air floating white capsule rail (.ca-nav-rail, p 5px) housing 36px circular page buttons;
 * the active page flips into a solid ocean-ink pill (.ca-ink) while inactive pages wash softly into --ca-sunken.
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
      className={cn("ca-nav-rail flex h-auto items-center gap-[5px] p-[5px] font-ca-display text-[13px] font-normal tabular-nums", className)}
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
          "ca-press inline-grid h-[36px] min-w-[36px] cursor-pointer place-items-center rounded-full text-muted-foreground outline-none select-none transition-colors duration-150 ease-ca hover:bg-(--ca-sunken) hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring aria-disabled:pointer-events-none aria-disabled:opacity-35 [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[15px]",
          isActive && "ca-ink hover:opacity-90",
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
    <PaginationLink aria-label="Go to previous page" size={text ? "default" : "icon"} className={cn("bg-(--ca-sunken)/65", className)} {...props}>
      <ChevronLeft />
      {text ? <span className="hidden sm:block">{text}</span> : null}
    </PaginationLink>
  )
}

function PaginationNext({ className, text, ...props }: PaginationLinkProps & { text?: string }) {
  return (
    <PaginationLink aria-label="Go to next page" size={text ? "default" : "icon"} className={cn("bg-(--ca-sunken)/65", className)} {...props}>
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
      className={cn("flex size-[36px] items-center justify-center rounded-full text-(--ca-muted-2) [&>svg]:size-[15px]", className)}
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
