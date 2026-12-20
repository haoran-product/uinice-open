import * as React from "react"
import { CheckIcon, Loader2Icon, SparklesIcon } from "lucide-react"

import { Skeleton, TextShimmer } from "@/components/terracotta/text-shimmer"
import { cn } from "@/lib/utils"

/**
 * ChatLoader · Terracotta Linen
 * Polite live-region assistant thinking indicator in three editorial forms: three warm-charcoal dots (`dots`),
 * terracotta sparkle with shimmering text and optional parchment skeleton bars (`shimmer`), or a live step trail (`steps`).
 * Optional `bubble` wraps it in a flat `.tl-frame` (10px radius, 0.5px hairline).
 *   <ChatLoader />  <ChatLoader variant="shimmer" label="Thinking…" lines={3} />
 *   <ChatLoader variant="steps" steps={["Searching the web", "Reading 3 sources", "Writing the answer"]} current={1} />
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
  /** dots: the screen-reader text; shimmer: the visible label. Default "Thinking…". */
  label?: React.ReactNode
  /** shimmer: skeleton lines under the label. */
  lines?: number
  /** steps: the step labels in order. */
  steps?: React.ReactNode[]
  /** steps: index of the running step. steps.length = all done. */
  current?: number
  /** Draw it inside a flat `.tl-frame` surface. */
  bubble?: boolean
}) {
  const text = label ?? "Thinking…"
  let body: React.ReactNode

  if (variant === "dots") {
    body = (
      <span className="flex h-[20px] items-center gap-[5px]" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="tl-pulse-ink size-[5px] rounded-[1px] bg-(--tl-ink-3)"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </span>
    )
  } else if (variant === "shimmer") {
    body = (
      <div className="grid gap-[10px]">
        <span className="tl-meta flex items-center gap-(--tl-gap-xs) text-(length:--tl-text-sm) text-(--tl-ink-2) [&_svg]:size-[15px] [&_svg]:stroke-[1.5]">
          <SparklesIcon aria-hidden className="text-(--tl-brand-text)" />
          <TextShimmer className="text-(length:--tl-text-sm)">{text}</TextShimmer>
        </span>
        {lines > 0 && (
          <div className="grid gap-(--tl-gap-sm)" aria-hidden>
            {Array.from({ length: lines }, (_, i) => (
              <Skeleton key={i} className="h-[10px]" style={{ width: `${[92, 78, 64, 84, 56][i % 5]}%` }} />
            ))}
          </div>
        )}
      </div>
    )
  } else {
    body = (
      <ol className="grid gap-(--tl-gap-sm) text-(length:--tl-text-sm) leading-(--tl-leading)">
        {steps.map((s, i) => {
          const status = i < current ? "done" : i === current ? "current" : "pending"
          if (status === "pending") return null
          return (
            <li
              key={i}
              data-status={status}
              aria-current={status === "current" ? "step" : undefined}
              className={cn(
                "tl-folio-row flex items-center gap-(--tl-gap-sm) rounded-(--tl-r-tag) px-[4px] py-[2px] [&_svg]:size-[15px] [&_svg]:shrink-0",
                status === "done" ? "text-(--tl-ink-3)" : "font-medium text-foreground"
              )}
            >
              {status === "done" ? (
                <CheckIcon aria-hidden className="text-primary" strokeWidth={1.75} />
              ) : (
                <Loader2Icon aria-hidden className="animate-spin text-(--tl-ink-2) stroke-[1.5] motion-reduce:animate-none" />
              )}
              {status === "current" ? <TextShimmer className="text-(length:--tl-text-sm)">{s}</TextShimmer> : <span>{s}</span>}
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
        "tl-folio-loader w-fit font-tl-sans text-(length:--tl-text-body) leading-(--tl-leading)",
        bubble && "tl-frame px-(--tl-px-lg) py-[12px]",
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
