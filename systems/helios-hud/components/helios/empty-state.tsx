import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Empty State · Helios HUD
 * Tactical standby bay inside a dashed 4-corner viewport frame (.hh-viewport-frame + .hh-scan),
 * optional 24px coordinate grid (`dots`), 44px framed square emblem (.hh-icon-chip),
 * Chakra Petch uppercase standby title, and mono // diagnostics description.
 * Usage: <EmptyState dots icon={<Radio />} title="NO SIGNAL" description="Awaiting carrier lock" action={<Button>SCAN</Button>} />
 */
function Empty({ className, dots, children, ...props }: React.ComponentProps<"div"> & { dots?: boolean }) {
  return (
    <div
      data-slot="empty"
      data-dots={dots || undefined}
      className={cn(
        "hh-viewport-frame hh-scan relative isolate flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-(--hh-gap-chip) overflow-hidden rounded-none bg-card/85 p-(--hh-pad-panel) text-center font-hh-mono text-hh-label text-balance text-muted-foreground",
        dots && "hh-hud-grid",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-header"
      className={cn("flex max-w-[380px] flex-col items-center gap-(--hh-gap-chip)", className)}
      {...props}
    />
  )
}

const emptyMediaVariants = cva("flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0", {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "hh-icon-chip size-[44px] [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function EmptyMedia({ className, variant = "default", ...props }: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(emptyMediaVariants({ variant, className }))}
      {...props}
    />
  )
}

function EmptyTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-title"
      className={cn("font-hh-display text-hh-read font-bold tracking-[0.06em] uppercase text-foreground", className)}
      {...props}
    />
  )
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="empty-description"
      className={cn(
        "max-w-[320px] font-hh-mono text-hh-meta tracking-[0.05em] uppercase text-muted-foreground before:mr-(--hh-gap-led) before:text-faint before:content-['//'] [&>a]:text-(--hh-brand-text) [&>a]:underline [&>a]:underline-offset-4",
        className
      )}
      {...props}
    />
  )
}

function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-content"
      className={cn("mt-(--hh-gap-led) flex w-full max-w-[380px] min-w-0 flex-col items-center gap-(--hh-gap-led) text-hh-label", className)}
      {...props}
    />
  )
}

function EmptyState({
  icon,
  title,
  description,
  action,
  ...props
}: Omit<React.ComponentProps<typeof Empty>, "title"> & {
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
}) {
  return (
    <Empty {...props}>
      <EmptyHeader>
        {icon && <EmptyMedia variant="icon">{icon}</EmptyMedia>}
        <EmptyTitle>{title}</EmptyTitle>
        {description && <EmptyDescription>{description}</EmptyDescription>}
      </EmptyHeader>
      {action && <EmptyContent>{action}</EmptyContent>}
    </Empty>
  )
}

export { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, EmptyMedia, EmptyState, emptyMediaVariants }
