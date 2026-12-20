import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Empty State · Sage Botanica
 * Asymmetric 41px bottom-left leaf-cut sage wash panel (.sb-leaf-cut) with a 45×45px 15px-radius misty-white squircle
 * icon tile (.sb-squircle), 18px Outfit title, 12px mist copy, and a primary botanical CTA.
 */
function Empty({ className, dots, children, ...props }: React.ComponentProps<"div"> & { dots?: boolean }) {
  return (
    <div
      data-slot="empty"
      data-dots={dots || undefined}
      className={cn(
        "sb-leaf-cut relative isolate flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-[12px] overflow-hidden px-[24px] py-[34px] text-center text-[13px] text-balance text-(--sb-mist)",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-header" className={cn("flex max-w-[340px] flex-col items-center gap-[10px]", className)} {...props} />
}

const emptyMediaVariants = cva("flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5]", {
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "sb-squircle [&_svg:not([class*='size-'])]:size-[22px]",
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
      className={cn("font-sb-display text-[18px] leading-[24px] font-semibold tracking-[-0.02em] text-foreground", className)}
      {...props}
    />
  )
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="empty-description"
      className={cn(
        "max-w-[300px] text-[12px] leading-[20px] text-(--sb-mist) [&>a]:font-semibold [&>a]:text-(--sb-brand-text) [&>a]:underline [&>a]:underline-offset-[4px]",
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
      className={cn("mt-[6px] flex w-full max-w-[340px] min-w-0 flex-col items-center gap-[10px] text-[13px]", className)}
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
