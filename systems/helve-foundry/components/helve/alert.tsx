import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Alert · Helve Foundry
 * Flat 4px Swiss specimen notice card (.ha-specimen) framed by a 1px hairline perimeter (zero left vertical bars,
 * zero thick 2px borders, zero colored dots). Semantic tone is carried cleanly by icon & title typography.
 */
const alertVariants = cva(
  "ha-specimen group/alert grid w-full grid-cols-[minmax(0,1fr)] items-start gap-x-[12px] px-[16px] py-[14px] text-left text-[14px] leading-[1.5] text-card-foreground has-[>svg]:grid-cols-[auto_minmax(0,1fr)] has-data-[slot=alert-action]:grid-cols-[minmax(0,1fr)_auto] has-[>svg]:has-data-[slot=alert-action]:grid-cols-[auto_minmax(0,1fr)_auto] *:[svg]:row-span-2 *:[svg]:mt-[2px] *:[svg]:stroke-[1.5] *:[svg]:text-(--alert-tone) *:[svg:not([class*='size-'])]:size-[16px]",
  {
    variants: {
      variant: {
        default: "[--alert-tone:var(--foreground)]",
        success: "[--alert-tone:var(--ha-success)]",
        warning: "[--alert-tone:var(--ha-warning)]",
        destructive: "border-destructive/30 bg-(--ha-err-bg)/50 [--alert-tone:var(--destructive)]",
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
        "text-[13.5px] leading-[1.35] font-semibold text-(--alert-tone) [&_a]:underline [&_a]:underline-offset-[3px]",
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
        "mt-[3px] text-[13.5px] leading-[1.5] text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-[3px] [&_p:not(:last-child)]:mb-[6px]",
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
      className={cn("col-start-2 row-span-2 row-start-1 flex items-center gap-[8px] self-center in-[.group\/alert:has(>svg)]:col-start-3", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction, alertVariants }
