import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Alert · Citron Block
 * Neo-brutal callout block (.cb-block): 66px min-height, 16px/12px padding, 12px column gap, 2px black border,
 * 5px radius, 4px 4px hard shadow. default = card white; warning = citron tint; success = green tint;
 * destructive = solid coral block with pure black ink. Leading 8px square marker hides when an icon is passed.
 */
const alertVariants = cva(
  "cb-block group/alert relative grid min-h-[66px] w-full grid-cols-[auto_minmax(0,1fr)] items-start gap-x-[12px] gap-y-[2px] px-[16px] py-[12px] text-left text-[14px] leading-[20px] font-medium has-data-[slot=alert-action]:grid-cols-[auto_minmax(0,1fr)_auto] *:[svg]:row-span-2 *:[svg]:mt-[2px] *:[svg]:stroke-[2] *:[svg]:text-current *:[svg:not([class*='size-'])]:size-[18px] has-[>svg]:*:data-[slot=alert-dot]:hidden",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground [--alert-mark:var(--primary)]",
        success: "bg-(--cb-ok-fill) text-foreground [--alert-mark:var(--cb-ok)]",
        warning: "bg-(--cb-warn-fill) text-foreground [--alert-mark:var(--primary)]",
        destructive: "bg-(--cb-err-fill) text-black [--alert-mark:#000000] **:data-[slot=alert-description]:text-black/85",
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
        className="col-start-1 row-span-2 row-start-1 mt-[5px] size-[10px] flex-none rounded-none border-2 border-border bg-(--alert-mark)"
      />
      {children}
    </div>
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn("col-start-2 text-[14px] leading-[20px] font-bold [&_a]:underline [&_a]:underline-offset-3", className)}
      {...props}
    />
  )
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 text-[14px] leading-[20px] font-medium text-ink-dim [&_a]:font-bold [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-3 [&_p:not(:last-child)]:mb-[8px]",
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
