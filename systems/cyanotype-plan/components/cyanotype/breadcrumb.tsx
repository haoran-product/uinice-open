import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { MoreHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Breadcrumb · Cyanotype Plan
 * Blueprint coordinate path inside a subtle .hb-tray strip:  11px IBM Plex Mono links separated
 * by `/` sheet ticks, ending in a full-perimeter primary-bordered .hb-key-chip for the active sheet.
 *   <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="/sheets">Sheets</BreadcrumbLink></BreadcrumbItem>
 *   <BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Refund</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>
 */
function Breadcrumb({ className, ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" className={cn("w-fit max-w-full", className)} {...props} />
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "hb-tray flex-wrap gap-[6px] px-[8px] py-[4px] font-hb-mono text-[11px] font-semibold  wrap-break-word text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="breadcrumb-item" className={cn("inline-flex items-center gap-[6px]", className)} {...props} />
}

/** A blueprint trail link. Pass `render={<Link href="…" />}` for router links. */
function BreadcrumbLink({ className, render, ...props }: useRender.ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(
          "hb-press inline-flex h-(--hb-h-xs) items-center rounded-(--hb-r-ctl) border border-transparent px-[6px] outline-none hover:border-(--hb-hair) hover:bg-card hover:text-foreground focus-visible:outline-[1.5px] focus-visible:outline-primary [&_svg]:stroke-[1.5] [&_svg:not([class*='size-'])]:size-[13px]",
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
      className={cn("hb-key-chip border border-primary bg-(--hb-select) px-[8px] text-(--hb-select-ink)", className)}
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
      className={cn("text-(--hb-dash) select-none [&>svg]:size-[13px] [&>svg]:stroke-[1.5]", className)}
      {...props}
    >
      {children ?? "/"}
    </li>
  )
}

function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn("grid size-(--hb-h-xs) place-items-center rounded-(--hb-r-ctl) border border-dashed border-(--hb-dash) text-(--hb-ink-dim) [&>svg]:size-[13px]", className)}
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
