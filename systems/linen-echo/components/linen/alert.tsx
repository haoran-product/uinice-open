/**
 * Alert · Linen Echo
 * 14px-radius studio notice card framed by a full-perimeter 1px hairline or 3-layer ring shadow
 * with restrained semantic tint fills and inline action slot; never uses a left accent bar.
 */

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const alertVariants = cva(
  "relative grid w-full grid-cols-[1fr_auto] items-start gap-x-[10px] gap-y-[2px] rounded-[14px] px-[16px] py-[12px] font-le-sans text-[13px] leading-[19px] has-[>svg]:grid-cols-[18px_1fr_auto] [&>svg]:mt-[2px] [&>svg]:size-[15px] [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "le-ring-card rounded-[14px] text-foreground [&>svg]:text-foreground",
        info:
          "border border-(--le-info)/20 bg-(--le-info-tint) text-foreground [&>svg]:text-(--le-info)",
        success:
          "border border-(--le-ok)/22 bg-(--le-ok-tint) text-foreground [&>svg]:text-(--le-ok)",
        warning:
          "border border-(--le-warn)/24 bg-(--le-warn-tint) text-foreground [&>svg]:text-(--le-warn)",
        destructive:
          "border border-(--le-bad)/24 bg-(--le-bad-tint) text-foreground [&>svg]:text-(--le-bad)",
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
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      data-variant={variant}
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn("col-start-2 font-medium text-[14px] leading-[20px] text-foreground", className)}
      {...props}
    />
  )
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn("col-start-2 text-[13px] leading-[18px] text-(--le-muted)", className)}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("col-start-3 row-span-2 row-start-1 self-center justify-self-end", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction, alertVariants }
