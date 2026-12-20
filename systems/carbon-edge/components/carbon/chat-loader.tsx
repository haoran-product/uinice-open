import * as React from "react"
import { CheckIcon, Loader2Icon, SparklesIcon } from "lucide-react"

import { Skeleton, TextShimmer } from "@/components/carbon/text-shimmer"
import { cn } from "@/lib/utils"

/**
 * ChatLoader · Carbon Edge
 * Live-region assistant progress indicator built with sharp 0px Carbon geometry:
 *   dots    three 6px square IBM Blue blocks pulsing in sequence
 *   shimmer sparkle + shimmering 12px `.ce-label`, with optional sharp 0px Skeleton bars (`lines`)
 *   steps   ordered status trail: done = muted check, current = IBM Blue spinner + shimmering label
 * Setting `bubble` wraps the loader in a 0px `.ce-tile` with a `2px` top IBM Blue rail (`border-t-2 border-t-(--ce-brand)`).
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
  /** Draw it inside a Carbon assistant tile (like ChatMessage from="assistant"). */
  bubble?: boolean
}) {
  const text = label ?? "Thinking…"
  let body: React.ReactNode

  if (variant === "dots") {
    body = (
      <span className="flex h-5 items-center gap-1.5" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 animate-pulse rounded-none bg-(--ce-brand) [animation-duration:1.1s] motion-reduce:animate-none"
            style={{ animationDelay: `${i * 0.16}s` }}
          />
        ))}
      </span>
    )
  } else if (variant === "shimmer") {
    body = (
      <div className="grid gap-3">
        <span className="ce-label flex items-center gap-2 font-semibold text-muted-foreground [&_svg]:size-3.5">
          <SparklesIcon aria-hidden className="text-(--ce-brand)" />
          <TextShimmer>{text}</TextShimmer>
        </span>
        {lines > 0 && (
          <div className="grid gap-2" aria-hidden>
            {Array.from({ length: lines }, (_, i) => (
              <Skeleton key={i} className="h-2.5 rounded-none" style={{ width: `${[92, 78, 64, 84, 56][i % 5]}%` }} />
            ))}
          </div>
        )}
      </div>
    )
  } else {
    body = (
      <ol className="grid gap-2 text-[12px] leading-[16px] tracking-[0.32px]">
        {steps.map((s, i) => {
          const status = i < current ? "done" : i === current ? "current" : "pending"
          if (status === "pending") return null
          return (
            <li
              key={i}
              data-status={status}
              aria-current={status === "current" ? "step" : undefined}
              className={cn(
                "flex items-center gap-2 [&_svg]:size-3.5 [&_svg]:shrink-0",
                status === "done" ? "text-muted-foreground" : "font-semibold text-foreground"
              )}
            >
              {status === "done" ? (
                <CheckIcon aria-hidden className="text-(--ce-brand)" strokeWidth={2.25} />
              ) : (
                <Loader2Icon aria-hidden className="animate-spin text-(--ce-brand) motion-reduce:animate-none" />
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
        "w-fit font-ce-sans text-[14px] leading-[20px] tracking-[0.16px]",
        bubble && "ce-tile rounded-none border border-(--ce-rule) border-t-2 border-t-(--ce-brand) bg-(--ce-layer-01) p-4 text-card-foreground",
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
