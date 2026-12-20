import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { MoreHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Breadcrumb · Cerulean Air
 * Floating pill-framed 13px sky-mist trail with dot separators (`·`); hoverable ancestor links tint softly into --ca-sunken,
 * while the current page sits inside a 26px sky-tint metadata capsule (.ca-pill-tag).
 */
function Breadcrumb({ className, ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" className={cn("inline-flex", className)} {...props} />
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "inline-flex flex-wrap items-center gap-[6px] rounded-full bg-card/85 px-[10px] py-[4px] text-[13px] wrap-break-word text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="breadcrumb-item" className={cn("inline-flex items-center gap-[6px]", className)} {...props} />
}

function BreadcrumbLink({ className, render, ...props }: useRender.ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(
          "inline-flex h-[26px] items-center rounded-full px-[8px] transition-colors duration-200 ease-ca outline-none hover:bg-(--ca-sunken) hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-offset-[2px] focus-visible:outline-ring [&_svg]:stroke-[1.35] [&_svg:not([class*='size-'])]:size-[14px]",
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "breadcrumb-link" },
  })
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn("ca-pill-tag bg-(--ca-tint) font-normal text-(--ca-tint-ink)", className)}
      {...props}
    />
  )
}

function BreadcrumbSeparator({ children, className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("text-(--ca-muted-2) select-none [&>svg]:size-[13px] [&>svg]:stroke-[1.35]", className)}
      {...props}
    >
      {children ?? "·"}
    </li>
  )
}

function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn("flex size-[26px] items-center justify-center rounded-full text-(--ca-muted-2) [&>svg]:size-[15px]", className)}
      {...props}
    >
      <MoreHorizontal />
      <span className="sr-only">More</span>
    </span>
  )
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
}
