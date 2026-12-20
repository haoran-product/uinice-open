import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Empty State · Citron Block
 * Dashed 2px black-bordered empty tray on paper-alt with a 48px solid citron hard-shadowed icon slab (.cb-slab),
 * 20px DM Sans Bold heading, 14px medium explanation, and centered action slot.
 */
function Empty({ className, dots, children, ...props }: React.ComponentProps<"div"> & { dots?: boolean }) {
  return (
    <div
      data-slot="empty"
      data-dots={dots || undefined}
      className={cn(
        "relative isolate flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-[12px] overflow-hidden rounded-(--cb-radius) border-2 border-dashed border-border bg-paper-alt/70 p-[28px] text-center text-[14px] leading-[20px] font-medium text-balance text-ink-dim",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-header" className={cn("flex max-w-[360px] flex-col items-center gap-[10px]", className)} {...props} />
}

const emptyMediaVariants = cva("flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[2]", {
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "cb-slab size-[48px] [&_svg:not([class*='size-'])]:size-[22px]",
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
  return <div data-slot="empty-title" className={cn("text-[20px] leading-[28px] font-bold tracking-[-0.02em] text-foreground", className)} {...props} />
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="empty-description"
      className={cn(
        "max-w-[320px] text-[14px] leading-[20px] font-medium text-ink-dim [&>a]:font-bold [&>a]:text-foreground [&>a]:underline [&>a]:underline-offset-4",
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
      className={cn("mt-[6px] flex w-full max-w-[360px] min-w-0 flex-col items-center gap-[10px]", className)}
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
