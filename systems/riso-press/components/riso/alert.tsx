import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Alert · Riso Press
 * Pressroom notice slip: square-cut 2px spot-ink frame with a 3px top ink rule (blue default, spark success, yellow warning, destructive red),
 * 7px status dot, 11px mono +18% title, and 14px Work Sans description.
 * <Alert variant="success"><AlertTitle>Calibration locked</AlertTitle><AlertDescription>Drums aligned within 0.3mm.</AlertDescription></Alert>
 */
const alertVariants = cva(
  "group/alert relative grid w-full grid-cols-[auto_minmax(0,1fr)] items-start gap-x-[12px] rounded-none border-2 border-(--alert-ink) border-t-[3px] bg-card px-[18px] py-[12px] text-left text-[14px] leading-[1.5] text-card-foreground has-data-[slot=alert-action]:grid-cols-[auto_minmax(0,1fr)_auto] *:[svg]:row-span-2 *:[svg]:mt-[3px] *:[svg]:text-(--alert-dot) *:[svg:not([class*='size-'])]:size-[15px] has-[>svg]:*:data-[slot=alert-dot]:hidden",
  {
    variants: {
      variant: {
        default: "[--alert-ink:var(--dr-ink-blue)] [--alert-dot:var(--dr-ink-blue)]",
        success: "[--alert-ink:var(--dr-spark)] [--alert-dot:var(--dr-spark)]",
        warning: "[--alert-ink:var(--dr-warning)] [--alert-dot:var(--dr-warning)]",
        destructive: "bg-(--dr-pink-soft) [--alert-ink:var(--destructive)] [--alert-dot:var(--destructive)]",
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
        className="col-start-1 row-span-2 row-start-1 mt-[6px] size-[7px] flex-none rounded-full bg-(--alert-dot)"
      />
      {children}
    </div>
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "col-start-2 font-dr-mono text-[11px] leading-[1.4] font-bold tracking-[0.18em] text-foreground uppercase [&_a]:underline [&_a]:underline-offset-[3px]",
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
        "col-start-2 mt-[4px] text-[14px] leading-[1.5] text-muted-foreground [&_a]:text-(--dr-brand-text) [&_a]:underline [&_a]:underline-offset-[3px] [&_p:not(:last-child)]:mb-[8px]",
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
