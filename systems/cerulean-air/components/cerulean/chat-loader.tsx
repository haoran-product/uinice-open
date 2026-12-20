import * as React from "react"
import { CheckIcon, Loader2Icon, SparklesIcon } from "lucide-react"

import { Skeleton, TextShimmer } from "@/components/cerulean/text-shimmer"
import { cn } from "@/lib/utils"

/**
 * ChatLoader · Cerulean Air
 * Streaming AI status indicator: pulsing cerulean dots in a sky-mist pill capsule, sparkle shimmer + pill skeleton lines,
 * or .ca-sunken-row step progression with 22px sky-tint check orbs, optionally framed in a 24px white assistant card.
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
  const text = label ?? "Thinking…"
  let body: React.ReactNode

  if (variant === "dots") {
    body = (
      <span className="ca-pill-tag h-[30px] gap-[6px] bg-(--ca-sunken) px-[12px]" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-[7px] animate-pulse rounded-full bg-(--ca-cerulean) [animation-duration:1.2s] motion-reduce:animate-none"
            style={{ animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </span>
    )
  } else if (variant === "shimmer") {
    body = (
      <div className="grid gap-[12px]">
        <span className="ca-pill-tag w-fit gap-[7px] bg-(--ca-tint) px-[12px] py-[4px] text-[13px] font-normal text-(--ca-tint-ink) [&_svg]:size-[14px] [&_svg]:stroke-[1.35]">
          <SparklesIcon aria-hidden />
          <TextShimmer>{text}</TextShimmer>
        </span>
        {lines > 0 && (
          <div className="grid gap-[8px]" aria-hidden>
            {Array.from({ length: lines }, (_, i) => (
              <Skeleton key={i} className="h-[10px]" style={{ width: `${[92, 78, 64, 84, 56][i % 5]}%` }} />
            ))}
          </div>
        )}
      </div>
    )
  } else {
    body = (
      <ol className="grid gap-[6px] text-[13px]">
        {steps.map((s, i) => {
          const status = i < current ? "done" : i === current ? "current" : "pending"
          if (status === "pending") return null
          return (
            <li
              key={i}
              data-status={status}
              aria-current={status === "current" ? "step" : undefined}
              className={cn(
                "ca-sunken-row flex items-center gap-[10px] px-[12px] py-[8px] [&_svg]:size-[13px] [&_svg]:shrink-0",
                status === "done" ? "text-muted-foreground" : "bg-(--ca-tint)/70 text-foreground"
              )}
            >
              {status === "done" ? (
                <span className="grid size-[22px] shrink-0 place-items-center rounded-full bg-(--ca-tint) text-(--ca-tint-ink)">
                  <CheckIcon aria-hidden strokeWidth={2.2} />
                </span>
              ) : (
                <span className="grid size-[22px] shrink-0 place-items-center rounded-full bg-card text-(--ca-cerulean) shadow-ca-soft">
                  <Loader2Icon aria-hidden className="animate-spin motion-reduce:animate-none" />
                </span>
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
        "w-fit text-[14px]",
        bubble && "ca-card rounded-bl-[10px] px-[22px] py-[18px] text-card-foreground",
        bubble && variant === "shimmer" && lines > 0 && "w-full max-w-[90%]",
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
