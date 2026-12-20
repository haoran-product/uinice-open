import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Empty State · Carbon Edge
 * Flat 0px IBM Carbon layer-01 empty panel (.ce-tile) with 1px structural border, 48px square icon tile, 20px/28px Carbon heading-03 title, 14px secondary line, and bottom action slot.
 * Usage: <EmptyState icon={<Package />} title="No orders yet" description="New orders show up here." action={<Button size="sm">Import</Button>} />
 */
function Empty({ className, dots, children, ...props }: React.ComponentProps<"div"> & { dots?: boolean }) {
  return (
    <div
      data-slot="empty"
      data-dots={dots || undefined}
      className={cn(
        "ce-tile relative isolate flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 overflow-hidden rounded-none border border-(--ce-rule) border-t-[3px] border-t-(--ce-brand) bg-(--ce-layer-01) p-8 text-center font-ce-sans text-[14px] leading-[20px] tracking-[0.16px] text-balance text-(--ce-ink-secondary)",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-header" className={cn("flex max-w-md flex-col items-center gap-2", className)} {...props} />
}

const emptyMediaVariants = cva("flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5]", {
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "size-(--ce-ctl-lg) rounded-none border border-(--ce-rule-strong) bg-(--ce-layer-02) text-(--ce-brand) [&_svg:not([class*='size-'])]:size-5",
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
      className={cn("ce-heading font-ce-sans text-[20px] leading-[28px] font-normal tracking-normal text-foreground", className)}
      {...props}
    />
  )
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="empty-description"
      className={cn(
        "max-w-sm text-[14px] leading-[20px] tracking-[0.16px] text-(--ce-ink-secondary) [&>a]:text-(--ce-brand-text) [&>a]:underline [&>a]:underline-offset-2",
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
      className={cn("mt-2 flex w-full max-w-sm min-w-0 flex-col items-center gap-2", className)}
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
