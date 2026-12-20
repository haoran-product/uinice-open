import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Empty State · Terracotta Linen
 * Generous 24px-padded quiet placeholder featuring a 40px 8px-radius warm linen icon tile (0.5px hairline, 20px
 * 1.5-stroke icon, zero shadow), 16px semibold heading, 14px / 1.4 tertiary charcoal copy, and optional action slot.
 */
function Empty({ className, dots, children, ...props }: React.ComponentProps<"div"> & { dots?: boolean }) {
  return (
    <div
      data-slot="empty"
      data-dots={dots || undefined}
      className={cn("tl-empty-stage", className)}
      {...props}
    >
      {children}
    </div>
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-header" className={cn("flex max-w-[360px] flex-col items-center gap-(--tl-gap-sm)", className)} {...props} />
}

const emptyMediaVariants = cva("flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5]", {
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "tl-folio-well size-[40px] text-foreground [&_svg:not([class*='size-'])]:size-[20px]",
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
  return (
    <div
      data-slot="empty-title"
      className={cn("tl-display text-[16px] leading-[1.25] text-foreground", className)}
      {...props}
    />
  )
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="empty-description"
      className={cn(
        "max-w-[320px] text-(length:--tl-text-body) leading-(--tl-leading) text-(--tl-ink-3) [&>a]:underline [&>a]:underline-offset-[4px] [&>a:hover]:text-foreground",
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
      className={cn("mt-[4px] flex w-full max-w-[360px] min-w-0 flex-col items-center gap-[10px]", className)}
      {...props}
    />
  )
}

/** One-line empty state helper. */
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
