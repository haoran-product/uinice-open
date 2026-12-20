import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Card · Helios HUD
 * Telemetry panel: 1.5px instrument frame, gold/cyan corner brackets (.hh-brackets), square corners, no shadow.
 * Padding follows the Relic measure: 32px (default) or 20px (size="sm", KPI and list tiles).
 * CardHeader is a header band split from the body by a 1px rule; CardTitle is 13px display uppercase,
 * CardDescription is a mono meta line, CardAction docks right (status tag, [LIVE], icon key).
 * CardFooter is a mono readout strip on surface-2 with a 1px top rule.
 * Usage: <Card size="sm"><CardHeader><CardTitle>CH-01 // Thermal</CardTitle></CardHeader><CardContent>…</CardContent></Card>
 */
function Card({ className, size = "default", ...props }: React.ComponentProps<"div"> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "hh-brackets group/card relative flex flex-col gap-(--hh-pad) border-(length:--hh-frame) border-(--hh-sheet-line) bg-card pb-(--hh-pad) font-hh-sans text-hh-body text-card-foreground [--hh-pad:var(--hh-pad-panel)] data-[size=sm]:[--hh-pad:var(--hh-pad-tile)] not-has-data-[slot=card-header]:pt-(--hh-pad) has-data-[slot=card-footer]:pb-0",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "grid auto-rows-min items-center gap-x-(--hh-gap-chip) gap-y-(--hh-gap-led) border-b border-(length:--hh-hair) border-border px-(--hh-pad) pt-[calc(var(--hh-pad)*0.6)] pb-[calc(var(--hh-pad)*0.45)] has-data-[slot=card-action]:grid-cols-[minmax(0,1fr)_auto]",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("font-hh-display text-hh-body font-bold tracking-[0.06em] uppercase text-foreground", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("font-hh-mono text-hh-meta tracking-[0.06em] uppercase text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 flex items-center gap-(--hh-gap-led) justify-self-end font-hh-mono text-hh-label uppercase", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("min-w-0 px-(--hh-pad)", className)} {...props} />
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex min-h-(--hh-ctl) items-center justify-between gap-(--hh-gap-chip) border-t border-(length:--hh-hair) border-border bg-surface-2 px-(--hh-pad) font-hh-mono text-hh-meta tracking-[0.06em] uppercase text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

/**
 * Panel: full-bleed console bezel with a 1.5px frame and a 3px gold rail across the top (.hh-rail-top);
 * dots adds the 24px coordinate grid (.hh-hud-grid) behind the content.
 */
function Panel({ className, dots, children, ...props }: React.ComponentProps<"section"> & { dots?: boolean }) {
  return (
    <section
      data-slot="panel"
      data-dots={dots || undefined}
      className={cn("hh-rail-top relative overflow-hidden border-(length:--hh-frame) border-(--hh-sheet-line) bg-card", dots && "hh-hud-grid", className)}
      {...props}
    >
      <div className="relative">{children}</div>
    </section>
  )
}

export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent, Panel }
