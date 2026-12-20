import * as React from "react"
import { CheckIcon, Loader2Icon, SparklesIcon } from "lucide-react"

import { Skeleton, TextShimmer } from "@/components/citron/text-shimmer"
import { cn } from "@/lib/utils"

/**
 * ChatLoader · Citron Block
 * Neo-brutal assistant thinking indicator:
 *   dots    three 8×8px black-bordered citron squares pulsing in turn (inside a `cb-block` bubble when `bubble` is set)
 *   shimmer sparkle + shimmering mono kicker label with optional 2px-bordered skeleton bars
 *   steps   step trail with square 18×18px bordered check / spinner boxes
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
  /** Draw it inside an assistant bubble (like ChatMessage from="assistant"). */
  bubble?: boolean
}) {
  const text = label ?? "Thinking…"
  let body: React.ReactNode

  if (variant === "dots") {
    body = (
      <span className="flex h-[20px] items-center gap-[6px]" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-[8px] animate-pulse border-2 border-border bg-primary [animation-duration:1.1s] motion-reduce:animate-none"
            style={{ animationDelay: `${i * 0.16}s` }}
          />
        ))}
      </span>
    )
  } else if (variant === "shimmer") {
    body = (
      <div className="grid gap-[10px]">
        <span className="flex items-center gap-[6px] font-cb-mono text-[12px] font-bold uppercase tracking-[0.04em] text-ink [&_svg]:size-[14px]">
          <SparklesIcon aria-hidden strokeWidth={2.2} />
          <TextShimmer>{text}</TextShimmer>
        </span>
        {lines > 0 && (
          <div className="grid gap-[8px]" aria-hidden>
            {Array.from({ length: lines }, (_, i) => (
              <Skeleton
                key={i}
                className="h-[12px]"
                style={{ width: `${[92, 78, 64, 84, 56][i % 5]}%` }}
              />
            ))}
          </div>
        )}
      </div>
    )
  } else {
    body = (
      <ol className="grid gap-[8px] text-[13px]">
        {steps.map((s, i) => {
          const status = i < current ? "done" : i === current ? "current" : "pending"
          if (status === "pending") return null
          return (
            <li
              key={i}
              data-status={status}
              aria-current={status === "current" ? "step" : undefined}
              className={cn(
                "flex items-center gap-[8px]",
                status === "done" ? "font-medium text-ink-dim" : "font-bold text-ink"
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "grid size-[18px] shrink-0 place-items-center border-2 border-border [&_svg]:size-[11px]",
                  status === "done" ? "bg-primary text-primary-foreground" : "bg-paper-alt text-ink"
                )}
              >
                {status === "done" ? (
                  <CheckIcon strokeWidth={2.8} />
                ) : (
                  <Loader2Icon className="animate-spin motion-reduce:animate-none" strokeWidth={2.4} />
                )}
              </span>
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
        "w-fit text-[14px]",
        bubble && "cb-block bg-card px-[12px] py-[10px] text-card-foreground",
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
