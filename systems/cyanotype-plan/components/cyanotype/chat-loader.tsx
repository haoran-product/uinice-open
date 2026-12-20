import * as React from "react"
import { CheckIcon, Loader2Icon, SparklesIcon } from "lucide-react"

import { Skeleton, TextShimmer } from "@/components/cyanotype/text-shimmer"
import { cn } from "@/lib/utils"

/**
 * ChatLoader · Cyanotype Plan
 * Blueprint telemetry loader: dots = three 2px-radius drafting micro-ticks pulsing in cyan; shimmer = dashed
 * .hb-zone status header with blueprint skeleton bars; steps = indexed IBM Plex Mono execution trace.
 *   <ChatLoader />  <ChatLoader variant="shimmer" label="Drafting…" lines={3} />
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
  const text = label ?? "Drafting…"
  let body: React.ReactNode

  if (variant === "dots") {
    body = (
      <span className="hb-pill h-(--hb-h-sm) gap-[7px] bg-(--hb-well) px-[11px]" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-[6px] animate-pulse rounded-(--hb-r-check) bg-primary [animation-duration:1.1s] motion-reduce:animate-none"
            style={{ animationDelay: `${i * 0.16}s` }}
          />
        ))}
      </span>
    )
  } else if (variant === "shimmer") {
    body = (
      <div className="grid gap-(--hb-gap-item)">
        <span className="hb-coord hb-rule flex items-center gap-(--hb-gap-item) pb-[6px] text-(--hb-brand-text) [&_svg]:size-[14px] [&_svg]:stroke-[1.5]">
          <SparklesIcon aria-hidden />
          <TextShimmer>{text}</TextShimmer>
        </span>
        {lines > 0 && (
          <div className="grid gap-[8px]" aria-hidden>
            {Array.from({ length: lines }, (_, i) => (
              <Skeleton key={i} className="h-[10px] rounded-(--hb-r-check)" style={{ width: `${[92, 78, 64, 84, 56][i % 5]}%` }} />
            ))}
          </div>
        )}
      </div>
    )
  } else {
    body = (
      <ol className="hb-zone grid gap-0 px-(--hb-pad-zone) py-[6px] font-hb-mono text-[12px]">
        {steps.map((s, i) => {
          const status = i < current ? "done" : i === current ? "current" : "pending"
          if (status === "pending") return null
          return (
            <li
              key={i}
              data-status={status}
              aria-current={status === "current" ? "step" : undefined}
              className={cn(
                "hb-rule flex items-center gap-(--hb-gap-item) py-[6px] last:border-b-0 [&_svg]:size-[14px] [&_svg]:shrink-0 [&_svg]:stroke-[1.5]",
                status === "done" ? "text-(--hb-ink-dim)" : "font-semibold text-foreground"
              )}
            >
              <span className="hb-key-chip h-[20px] min-w-[24px] text-(--hb-ink-dim)">{String(i + 1).padStart(2, "0")}</span>
              {status === "done" ? (
                <CheckIcon aria-hidden className="text-(--hb-success)" />
              ) : (
                <Loader2Icon aria-hidden className="animate-spin text-(--hb-brand) motion-reduce:animate-none" />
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
        "w-fit font-hb-sans text-[14px]",
        bubble && "hb-node px-(--hb-pad-node) py-(--hb-pad-zone)",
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
