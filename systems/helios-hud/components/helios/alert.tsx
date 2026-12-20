import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Alert · Helios HUD
 * A telemetry notice on a 1.5px channel-coloured frame with corner brackets (.hh-brackets) and a subtle status wash.
 * Variant = channel colour of the full frame, the 7px square beacon and the `//` before the title: default cyan, success green,
 * warning gold, destructive crimson. Title is Azeret Mono 10.5px caps; body is 13px Archivo in muted ink.
 * A leading svg replaces the square beacon. AlertAction sits at the right edge behind a 1px hair rule.
 * Usage: <Alert variant="warning"><AlertTitle>Coolant low</AlertTitle><AlertDescription>Loop B at 18%.</AlertDescription></Alert>
 */
const alertVariants = cva(
  "hh-brackets group/alert relative grid w-full grid-cols-[auto_minmax(0,1fr)] items-start gap-x-(--hh-gap-chip) gap-y-[6px] border-(length:--hh-frame) border-(--alert-c) bg-card py-[13px] px-(--hh-pad-chip) text-left font-hh-sans text-hh-body text-card-foreground has-data-[slot=alert-action]:grid-cols-[auto_minmax(0,1fr)_auto] *:[svg]:row-span-2 *:[svg]:text-(--alert-c) *:[svg:not([class*='size-'])]:size-[14px] has-[>svg]:*:data-[slot=alert-dot]:hidden",
  {
    variants: {
      variant: {
        default: "bg-cyan-soft/30 [--alert-c:var(--hh-cyan)]",
        success: "bg-(--hh-success-soft)/30 [--alert-c:var(--hh-success)]",
        warning: "bg-soft/45 [--alert-c:var(--hh-warning)]",
        destructive: "bg-(--hh-danger-soft)/40 [--alert-c:var(--destructive)]",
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
      <span data-slot="alert-dot" aria-hidden className="hh-dot col-start-1 row-start-1 mt-[2px] text-(--alert-c)" />
      {children}
    </div>
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "col-start-2 font-hh-mono text-hh-label font-semibold tracking-[0.06em] uppercase before:mr-[0.5em] before:text-(--alert-c) before:content-['//'] [&_a]:underline [&_a]:underline-offset-3",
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
        "col-start-2 text-hh-body text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-3 [&_p:not(:last-child)]:mb-[6px]",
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
        "col-start-3 row-span-2 row-start-1 flex items-center gap-(--hh-gap-led) self-stretch border-l-(length:--hh-hair) border-border pl-(--hh-pad-chip)",
        className
      )}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction, alertVariants }
