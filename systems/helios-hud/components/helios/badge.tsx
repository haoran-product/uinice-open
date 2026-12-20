import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Badge · Helios HUD
 * A 20px telemetry tag in Azeret Mono 9.5px caps. Filled variants are hex-cut (.hh-badge-hex): both ends angled in 5px.
 * default = slate, success = green, warning = solid gold, destructive = solid crimson, ink = cyan channel.
 * outline drops the hex cut for a 1px cyan-rimmed wire box with subtle telemetry tint.
 * `dot` puts a 7px square status dot (.hh-dot) before the label; never a round pill.
 * Usage: <Badge variant="warning" dot>WARN</Badge>
 */
const badgeVariants = cva(
  "hh-badge-hex group/badge relative inline-flex h-(--hh-ctl-xs) w-fit shrink-0 items-center gap-(--hh-gap-led) px-[11px] font-hh-mono text-hh-meta leading-none font-semibold tracking-[0.06em] uppercase whitespace-nowrap select-none [&>svg]:pointer-events-none [&>svg]:size-[10px]!",
  {
    variants: {
      variant: {
        default: "bg-surface-2 text-muted-foreground",
        success: "bg-(--hh-success-soft) text-success",
        warning: "bg-primary text-primary-foreground",
        destructive: "bg-(--hh-danger-fill) text-white",
        ink: "bg-cyan-soft text-cyan",
        outline: "border-(length:--hh-hair) border-cyan/70 bg-cyan-soft/30 px-[8px] text-cyan [clip-path:none]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  dot = false,
  render,
  children,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { dot?: boolean }) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
        children: (
          <>
            {dot && <i data-slot="badge-dot" aria-hidden className="hh-dot -ml-[2px]" />}
            {children}
          </>
        ),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
