import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { MoreHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Breadcrumb · Helve Foundry
 * Hairline-bounded IBM Plex Mono specimen path (.ha-meta) separated by `/` hairlines; the active folio entry
 * prints in bold carbon ink wrapped in Foundry brackets (.ha-index).
 */
function Breadcrumb({ className, ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" className={cn(className)} {...props} />
}

function BreadcrumbList({ className, children, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "ha-meta inline-flex flex-wrap items-center gap-[8px] rounded-(--ha-ctl-r) border-b border-b-(--ha-hair) bg-(--ha-tray)/65 px-[12px] py-[6px] ha-meta ha-tnum font-ha-mono text-[11.5px] text-(--ha-dim)",
        className
      )}
      {...props}
    >
      {children}
    </ol>
  )
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="breadcrumb-item" className={cn("inline-flex items-center gap-[8px]", className)} {...props} />
}

function BreadcrumbLink({ className, render, ...props }: useRender.ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(
          "ha-focus rounded-(--ha-ctl-r) border-b border-transparent pb-px transition-colors duration-(--ha-quick) ease-(--ha-ease) hover:border-b-foreground hover:text-foreground [&_svg]:size-[13px] [&_svg]:stroke-[1.5]",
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
      className={cn("ha-index font-semibold text-foreground", className)}
      {...props}
    />
  )
}

function BreadcrumbSeparator({ children, className, ...props }: React.ComponentProps<"li">) {
  return (
    <li data-slot="breadcrumb-separator" role="presentation" aria-hidden="true" className={cn("font-ha-mono text-(--ha-dim) select-none", className)} {...props}>
      {children ?? "/"}
    </li>
  )
}

function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span data-slot="breadcrumb-ellipsis" role="presentation" aria-hidden="true" className={cn("ha-badge-cell size-[20px] [&_svg]:size-[13px] [&_svg]:stroke-[1.5]", className)} {...props}>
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
