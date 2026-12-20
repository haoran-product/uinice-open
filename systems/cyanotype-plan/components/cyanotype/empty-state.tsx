import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Empty State · Cyanotype Plan
 * Blueprint dashed schematic enclosure (.hb-zone + 28px .hb-grid, upgrading to dual-tier .hb-grid-major
 * when `dots` is enabled), 42px circular .hb-indicator icon disc, Space Grotesk heading, and IBM Plex Mono description.
 * Usage: <EmptyState icon={<Package />} title="No orders yet" description="Issue sheets show up here." action={<Button size="sm">Import</Button>} />
 */
function Empty({ className, dots, children, ...props }: React.ComponentProps<"div"> & { dots?: boolean }) {
  return (
    <div
      data-slot="empty"
      data-dots={dots || undefined}
      className={cn(
        "hb-zone relative isolate flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-(--hb-gap-ctrl) overflow-hidden p-(--hb-pad-board) py-[28px] text-center font-hb-sans text-[13px] text-balance text-muted-foreground",
        dots ? "hb-grid-major" : "hb-grid",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-header" className={cn("flex max-w-[360px] flex-col items-center gap-(--hb-gap-item)", className)} {...props} />
}

const emptyMediaVariants = cva("flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5]", {
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "hb-indicator hb-tool size-(--hb-h-ctl) rounded-full border-dashed border-(--hb-dash) text-(--hb-brand-text)  [&_svg:not([class*='size-'])]:size-[18px]",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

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
  return <div data-slot="empty-title" className={cn("hb-display text-[18px] leading-[22px] text-foreground", className)} {...props} />
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="empty-description"
      className={cn(
        "hb-coord max-w-[300px] leading-[18px] normal-case text-(--hb-ink-dim) [&>a]:text-(--hb-brand-text) [&>a]:underline [&>a]:decoration-dashed [&>a]:underline-offset-4",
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
      className={cn("mt-[6px] flex w-full max-w-[360px] min-w-0 flex-col items-center gap-(--hb-gap-item) text-[12px]", className)}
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
