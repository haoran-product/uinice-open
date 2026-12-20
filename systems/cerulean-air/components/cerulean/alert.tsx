import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Alert · Cerulean Air
 * Borderless 20px rounded inline notice washed in soft sky/status tint (--ca-sunken, --ca-up-tint, --ca-warn-tint, --ca-down-tint) with an 8px leading status dot,
 * 15px Outfit Medium title, 13px muted body, and trailing pill AlertAction.
 */
const alertVariants = cva(
  "group/alert relative grid w-full grid-cols-[auto_minmax(0,1fr)] items-start gap-x-[12px] gap-y-[2px] rounded-[20px] px-[20px] py-[16px] text-left text-[13px] leading-[1.45] text-foreground has-data-[slot=alert-action]:grid-cols-[auto_minmax(0,1fr)_auto] *:[svg]:row-span-2 *:[svg]:mt-[2px] *:[svg]:stroke-[1.35] *:[svg]:text-current *:[svg:not([class*='size-'])]:size-[18px] has-[>svg]:*:data-[slot=alert-dot]:hidden",
  {
    variants: {
      variant: {
        default: "bg-(--ca-sunken) [--alert-dot:var(--ca-cerulean)]",
        success: "bg-(--ca-up-tint) [--alert-dot:var(--ca-up)] *:[svg]:text-(--ca-up)",
        warning: "bg-(--ca-warn-tint) [--alert-dot:var(--ca-warn)] *:[svg]:text-(--ca-warn)",
        destructive: "bg-(--ca-down-tint) [--alert-dot:var(--ca-down)] *:[svg]:text-(--ca-down)",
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
        className="col-start-1 row-span-2 row-start-1 mt-[6px] size-[8px] flex-none rounded-full bg-(--alert-dot)"
      />
      {children}
    </div>
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn("col-start-2 font-ca-display text-[15px] leading-[1.35] font-medium [&_a]:underline [&_a]:underline-offset-[4px]", className)}
      {...props}
    />
  )
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 text-[13px] text-muted-foreground [&_a]:text-(--ca-tint-ink) [&_a]:underline [&_a]:underline-offset-[4px] [&_p:not(:last-child)]:mb-[6px]",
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
