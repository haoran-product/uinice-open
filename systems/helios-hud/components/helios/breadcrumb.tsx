import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { MoreHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Breadcrumb · Helios HUD
 * A channel path read like a node address: `// SEC-NODE // 04 // [ TELEMETRY ]`, all Azeret Mono 9.5px caps.
 * The list sits on a 26px hairline-underlined strip led by a primary `//` prefix. Links are muted; hover draws a 1.5px gold underline.
 * The current page is gold and wrapped in [ ] (.hh-bracket-label). The default separator is `//` in faint ink.
 * BreadcrumbEllipsis is a 20px square key with a 1px frame.
 * Usage: <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="/">Ops</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Telemetry</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>
 */
function Breadcrumb({ className, ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" className={cn(className)} {...props} />
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "flex min-h-(--hh-ctl-sm) flex-wrap items-center gap-x-(--hh-gap-led) gap-y-[2px] border-b-(length:--hh-hair) border-border pb-1 font-hh-mono text-hh-meta tracking-[0.06em] uppercase wrap-break-word text-muted-foreground before:mr-0.5 before:font-semibold before:text-primary before:content-['//']",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="breadcrumb-item" className={cn("inline-flex h-(--hh-ctl-xs) items-center gap-(--hh-gap-led)", className)} {...props} />
}

function BreadcrumbLink({ className, render, ...props }: useRender.ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(
          "inline-flex h-full items-center gap-(--hh-gap-led) border-b-(length:--hh-frame) border-transparent transition-[color,border-color] duration-(--hh-hover) ease-hh outline-none hover:border-primary hover:text-(--hh-brand-text) focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ring [&_svg:not([class*='size-'])]:size-[11px]",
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
      className={cn("hh-bracket-label font-semibold text-(--hh-brand-text)", className)}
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
      className={cn("text-faint select-none [&>svg]:size-[11px]", className)}
      {...props}
    >
      {children ?? "//"}
    </li>
  )
}

function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-slot="breadcrumb-ellipsis"
      className={cn(
        "grid size-(--hh-ctl-xs) place-items-center border-(length:--hh-hair) border-border text-muted-foreground [&>svg]:size-[12px]",
        className
      )}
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
