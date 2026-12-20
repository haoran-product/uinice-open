import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Empty State · Helve Foundry
 * Flat Swiss archival placeholder framed by a dashed hairline and 2px solid carbon crown rule, 39px circular
 * .ha-orb icon badge, Archivo bold heading, 14px Inter body copy, and optional .ha-ruler baseline pattern.
 */
function Empty({ className, dots, children, ...props }: React.ComponentProps<"div"> & { dots?: boolean }) {
  return (
    <div
      data-slot="empty"
      data-dots={dots || undefined}
      className={cn(
        "ha-callout-plate relative isolate flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-[14px] overflow-hidden rounded-(--ha-ctl-r) border border-dashed border-(--ha-ink-line)/65 border-t border-t-solid border-t-foreground bg-(--ha-tray)/55 px-[28px] pt-[16px] pb-[32px] text-center font-ha-sans text-[14px] text-balance text-muted-foreground shadow-none",
        dots && "ha-ruler",
        className
      )}
      {...props}
    >
      <div className="flex w-full items-center justify-between ha-hair-b pb-[10px]">
        <span className="ha-index font-ha-mono text-[10px] text-(--ha-dim)">
          Empty · Specimen
        </span>
      </div>
      {children}
    </div>
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-header" className={cn("flex max-w-[380px] flex-col items-center gap-[10px]", className)} {...props} />
}

const emptyMediaVariants = cva("inline-flex shrink-0 items-center justify-center [&_svg]:stroke-[1.5]", {
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "ha-orb border-(--ha-ink-line) bg-card text-foreground [&_svg]:size-[18px]",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

function EmptyMedia({ className, variant = "default", ...props }: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>) {
  return <div data-slot="empty-icon" data-variant={variant} className={cn(emptyMediaVariants({ variant, className }))} {...props} />
}

function EmptyTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-title" className={cn("ha-display font-ha-display text-[20px] leading-[1.15] font-bold tracking-[-0.025em] text-foreground", className)} {...props} />
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="empty-description" className={cn("max-w-[340px] text-[14px] leading-[1.5] text-muted-foreground [&>a]:underline [&>a]:decoration-(--ha-ink-line) [&>a]:underline-offset-[3px]", className)} {...props} />
}

function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-content" className={cn("mt-[6px] flex w-full max-w-[360px] min-w-0 flex-col items-center gap-[10px]", className)} {...props} />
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
