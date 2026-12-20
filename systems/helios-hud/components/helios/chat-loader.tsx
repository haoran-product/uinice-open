import * as React from "react"
import { CheckIcon, Loader2Icon, RadioIcon } from "lucide-react"

import { Skeleton, TextShimmer } from "@/components/helios/text-shimmer"
import { cn } from "@/lib/utils"

/**
 * ChatLoader · Helios HUD
 * Telemetry signal status indicator while AI-7 computes a response.
 * dots    = three sequential 7px square LED beacons (.hh-dot) pulsing in gold/cyan (never round dots).
 * shimmer = Radio beacon + shimmering Azeret Mono status readout with optional framed Skeleton lines.
 * steps   = tabular mono pipeline trace with emerald check / active cyan spinner.
 * `bubble` wraps it in a 1.5px cyan-framed bracketed telemetry row (.hh-brackets).
 * Usage: <ChatLoader variant="shimmer" label="SYNCING RING-0…" lines={3} />
 */
function ChatLoader({
  className,
  variant = "dots",
  label,
  lines = 0,
  steps = [],
  current = 0,
  bubble = false,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  variant?: "dots" | "shimmer" | "steps"
  label?: React.ReactNode
  lines?: number
  steps?: React.ReactNode[]
  current?: number
  bubble?: boolean
}) {
  const text = label ?? "PROCESSING TELEMETRY…"
  let body: React.ReactNode

  if (variant === "dots") {
    body = (
      <span className="inline-flex h-(--hh-ctl-xs) items-center gap-(--hh-gap-led)" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="hh-dot hh-ping text-primary motion-reduce:animate-none"
            style={{ animationDelay: `${i * 0.22}s` }}
          />
        ))}
        <span className="font-hh-mono text-hh-micro tracking-[0.08em] uppercase text-muted-foreground">
          SIGNAL
        </span>
      </span>
    )
  } else if (variant === "shimmer") {
    body = (
      <div className="grid gap-(--hh-gap-led)">
        <span className="flex items-center gap-(--hh-gap-led) font-hh-mono text-hh-label uppercase text-cyan [&_svg]:size-3.5">
          <RadioIcon aria-hidden />
          <TextShimmer>{text}</TextShimmer>
        </span>
        {lines > 0 && (
          <div className="grid gap-(--hh-gap-led)" aria-hidden>
            {Array.from({ length: lines }, (_, i) => (
              <Skeleton key={i} className="h-[10px]" style={{ width: `${[92, 78, 64, 84, 56][i % 5]}%` }} />
            ))}
          </div>
        )}
      </div>
    )
  } else {
    body = (
      <ol className="grid gap-(--hh-gap-led) font-hh-mono text-hh-label uppercase">
        {steps.map((s, i) => {
          const status = i < current ? "done" : i === current ? "current" : "pending"
          if (status === "pending") return null
          return (
            <li
              key={i}
              data-status={status}
              aria-current={status === "current" ? "step" : undefined}
              className={cn(
                "flex items-center gap-(--hh-gap-led) [&_svg]:size-3.5 [&_svg]:shrink-0",
                status === "done" ? "text-muted-foreground" : "font-semibold text-foreground"
              )}
            >
              {status === "done" ? (
                <CheckIcon aria-hidden className="text-success" strokeWidth={2.25} />
              ) : (
                <Loader2Icon aria-hidden className="animate-spin text-cyan motion-reduce:animate-none" />
              )}
              {status === "current" ? <TextShimmer>{s}</TextShimmer> : <span>{s}</span>}
            </li>
          )
        })}
      </ol>
    )
  }

  return (
    <div
      data-slot="chat-loader"
      data-variant={variant}
      role="status"
      aria-live="polite"
      className={cn(
        "w-fit font-hh-mono text-hh-label",
        bubble &&
          "hh-brackets rounded-none border-(length:--hh-frame) border-cyan/70 bg-card px-(--hh-pad-chip) py-(--hh-gap-chip) text-card-foreground",
        bubble && variant === "shimmer" && lines > 0 && "w-full max-w-[88%]",
        !bubble && variant === "shimmer" && lines > 0 && "w-full",
        className
      )}
      {...props}
    >
      {body}
      {variant === "dots" && <span className="sr-only">{text}</span>}
    </div>
  )
}

export { ChatLoader }
