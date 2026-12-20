import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Alert · Sage Botanica
 * Flat botanical notice block: 14px corners with a 28px bottom-left leaf swoop, zero drop shadow, and a 1px full-perimeter semantic border.
 * Default and success sit in sage wash; warning and destructive shift to warm clay wash with matching semantic dot and icon tints.
 * Pass a custom icon as the first child to replace the botanical status dot; AlertAction anchors on the right.
 */
const alertVariants = cva(
  "group/alert relative grid w-full grid-cols-[auto_minmax(0,1fr)] items-start gap-x-[12px] gap-y-[4px] overflow-hidden rounded-[14px] rounded-bl-[28px] border px-[18px] py-[14px] text-left text-[13px] leading-[20px] has-data-[slot=alert-action]:grid-cols-[auto_minmax(0,1fr)_auto] *:[svg]:row-span-2 *:[svg]:mt-[2px] *:[svg]:stroke-[1.5] *:[svg]:text-(--sb-alert-dot) *:[svg:not([class*='size-'])]:size-[18px] has-[>svg]:*:data-[slot=alert-dot]:hidden",
  {
    variants: {
      variant: {
        default: "border-primary/30 bg-(--sb-leaf) text-(--sb-leaf-ink) [--sb-alert-dot:var(--primary)]",
        success: "border-(--sb-success)/35 bg-(--sb-leaf) text-(--sb-leaf-ink) [--sb-alert-dot:var(--sb-success)]",
        warning: "border-(--sb-warning)/35 bg-(--sb-clay) text-(--sb-clay-ink) [--sb-alert-dot:var(--sb-warning)]",
        destructive: "border-destructive/35 bg-(--sb-clay) text-(--sb-clay-ink) [--sb-alert-dot:var(--destructive)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant = "default",
  children,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div data-slot="alert" data-variant={variant} role="alert" className={cn(alertVariants({ variant }), className)} {...props}>
      <span
        data-slot="alert-dot"
        aria-hidden
        className="col-start-1 row-span-2 row-start-1 mt-[6px] size-[7px] flex-none rounded-full bg-(--sb-alert-dot)"
      />
      {children}
    </div>
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn("col-start-2 font-sb-display text-[14px] leading-[20px] font-semibold tracking-[-0.01em] [&_a]:underline [&_a]:underline-offset-[4px]", className)}
      {...props}
    />
  )
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 text-[12px] leading-[19px] opacity-80 [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-[4px] [&_p:not(:last-child)]:mb-[6px]",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("col-start-3 row-span-2 row-start-1 flex items-center gap-[8px] self-center", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction, alertVariants }
