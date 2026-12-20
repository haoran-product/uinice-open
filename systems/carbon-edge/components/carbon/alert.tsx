import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Alert · Carbon Edge
 * Measured IBM Carbon v11 Inline Notification (.ce-notice): 0px sharp corners, 48px minimum height, 3px solid semantic top accent bar with 1px structural border, calm neutral surface, and 16px horizontal padding (zero status dots, zero left vertical bars).
 * Supports default (IBM Blue info), success (Carbon Green), warning (Carbon Yellow), and destructive (Carbon Red).
 *   <Alert variant="warning"><AlertTitle>Cut-off window in 12 min</AlertTitle><AlertDescription>Release SGD FAST batches before 16:00 SGT.</AlertDescription></Alert>
 */
const alertVariants = cva(
  "ce-notice group/alert relative grid w-full grid-cols-[minmax(0,1fr)] items-start gap-x-3 gap-y-1 bg-(--ce-layer-01) px-4 py-3 text-left text-[14px] leading-[18px] tracking-[0.16px] text-foreground has-[>svg]:grid-cols-[auto_minmax(0,1fr)] has-data-[slot=alert-action]:grid-cols-[minmax(0,1fr)_auto] has-[>svg]:has-data-[slot=alert-action]:grid-cols-[auto_minmax(0,1fr)_auto] *:[svg]:row-span-2 *:[svg]:mt-0.5 *:[svg]:stroke-[1.5] *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "border-(--ce-rule) border-t-(--ce-brand) *:[svg]:text-(--ce-brand)",
        success:
          "border-(--ce-rule) border-t-(--ce-success) *:[svg]:text-(--ce-success)",
        warning:
          "border-(--ce-rule) border-t-(--ce-warning-bar) *:[svg]:text-(--ce-warning)",
        destructive:
          "border-(--ce-rule) border-t-(--ce-danger) *:[svg]:text-(--ce-danger)",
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
      {children}
    </div>
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn("font-semibold text-foreground group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3", className)}
      {...props}
    />
  )
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-(--ce-ink-secondary) group-has-[>svg]/alert:col-start-2 [&_a]:text-(--ce-brand-text) [&_a]:underline [&_a]:underline-offset-3 [&_p:not(:last-child)]:mb-2",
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
      className={cn("col-start-2 row-span-2 row-start-1 flex items-center gap-2 self-center group-has-[>svg]/alert:col-start-3", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction, alertVariants }
