import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Alert · Terracotta Linen
 * Flat zero-shadow 10px-radius notice pairing semantic paper wash, full 0.5px semantic hairline border,
 * and optional 1.5-stroke semantic icon. Zero colored status dots and zero left accent bars.
 */
const alertVariants = cva(
  "group/alert relative grid w-full grid-cols-[minmax(0,1fr)] items-start gap-x-[12px] gap-y-[2px] overflow-hidden rounded-[10px] border-(length:--tl-hair-w) px-(--tl-px-lg) py-[14px] text-left text-(length:--tl-text-body) leading-(--tl-leading) has-[>svg]:grid-cols-[auto_minmax(0,1fr)] has-data-[slot=alert-action]:grid-cols-[minmax(0,1fr)_auto] has-[>svg]:has-data-[slot=alert-action]:grid-cols-[auto_minmax(0,1fr)_auto] *:[svg]:row-span-2 *:[svg]:mt-[2px] *:[svg]:stroke-[1.5] *:[svg]:text-(--alert-tone) *:[svg:not([class*='size-'])]:size-[16px]",
  {
    variants: {
      variant: {
        default: "border-(--tl-hair-mid) bg-(--tl-linen) text-foreground [--alert-tone:var(--tl-ink-2)]",
        success: "border-(--tl-success-border) bg-(--tl-success-soft) text-foreground [--alert-tone:var(--tl-success)]",
        warning: "border-(--tl-warning-border) bg-(--tl-warning-soft) text-foreground [--alert-tone:var(--tl-warning)]",
        destructive:
          "border-(--tl-danger-border) bg-(--tl-danger-soft) text-foreground [--alert-tone:var(--tl-danger-ink)]",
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
        "col-start-1 group-has-[>svg]/alert:col-start-2 text-(length:--tl-text-body) leading-(--tl-leading) font-semibold text-foreground [&_a]:underline [&_a]:underline-offset-[3px]",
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
        "col-start-1 group-has-[>svg]/alert:col-start-2 text-(length:--tl-text-sm) leading-(--tl-leading) text-(--tl-ink-2) [&_a]:underline [&_a]:underline-offset-[3px]",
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
      className={cn("col-start-2 group-has-[>svg]/alert:col-start-3 row-span-2 row-start-1 self-center justify-self-end", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
