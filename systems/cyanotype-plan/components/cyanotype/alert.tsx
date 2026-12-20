import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Alert · Cyanotype Plan
 * Flat architectural notice panel: uniform 1px full-perimeter semantic border (zero left vertical bars,
 * zero colored status dots), 4px node radius, and restrained tonal fill. Pass an icon as first child when needed.
 *   <Alert variant="warning"><AlertTitle>Revision hold</AlertTitle><AlertDescription>Resolve clash before Rev 05 issue.</AlertDescription></Alert>
 */
const alertVariants = cva(
  "hb-node group/alert relative grid w-full grid-cols-[minmax(0,1fr)] items-start gap-x-(--hb-gap-item) gap-y-[4px] px-(--hb-pad-node) py-(--hb-pad-zone) text-left font-hb-sans text-[14px] leading-[20px] text-card-foreground has-[>svg]:grid-cols-[auto_minmax(0,1fr)] has-data-[slot=alert-action]:grid-cols-[minmax(0,1fr)_auto] has-[>svg]:has-data-[slot=alert-action]:grid-cols-[auto_minmax(0,1fr)_auto] *:[svg]:col-start-1 *:[svg]:row-start-1 *:[svg]:row-span-2 *:[svg]:mt-[2px] *:[svg]:stroke-[1.5] *:[svg]:text-(--alert-tone) *:[svg:not([class*='size-'])]:size-[16px]",
  {
    variants: {
      variant: {
        default: "border-(--hb-rule) bg-(--hb-well) [--alert-tone:var(--hb-brand)]",
        success: "border-(--hb-success)/40 bg-(--hb-success-bg)/55 [--alert-tone:var(--hb-success)]",
        warning: "border-(--hb-warning)/40 bg-(--hb-warning-bg)/55 [--alert-tone:var(--hb-warning)]",
        destructive: "border-destructive/45 bg-(--hb-danger-bg)/60 [--alert-tone:var(--destructive)]",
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
      className={cn(
        "hb-display col-start-1 group-has-[>svg]/alert:col-start-2 text-[14px] leading-[20px] [&_a]:underline [&_a]:underline-offset-3",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-1 group-has-[>svg]/alert:col-start-2 text-[13px] leading-[20px] text-muted-foreground [&_a]:text-(--hb-brand-text) [&_a]:underline [&_a]:underline-offset-3 [&_p:not(:last-child)]:mb-(--hb-gap-item)",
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
      className={cn(
        "col-start-2 row-start-1 row-span-2 group-has-[>svg]/alert:col-start-3 flex items-center gap-(--hb-gap-item) self-center justify-self-end",
        className
      )}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction, alertVariants }
