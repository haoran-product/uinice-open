import * as React from "react"
import { CheckIcon, Loader2Icon, SparklesIcon } from "lucide-react"

import { Skeleton, TextShimmer } from "@/components/sage/text-shimmer"
import { cn } from "@/lib/utils"

/**
 * ChatLoader · Sage Botanica
 * Botanical thinking indicators echoing Sage Botanica's 15×5px / 5×5px indicator cadence:
 * dots = elongated sage pill + two 5px dots pulsing in turn; shimmer = sparkle + sweeping label + dew skeleton bars;
 * steps = vertical herbal progress trail with 18px squircle status marks.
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
      <span className="flex h-[20px] items-center gap-[5px]" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={cn(
              "h-[5px] animate-pulse rounded-full bg-primary [animation-duration:1.25s] motion-reduce:animate-none",
              i === 0 ? "w-[15px]" : "w-[5px] bg-(--sb-stem)"
            )}
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </span>
    )
  } else if (variant === "shimmer") {
    body = (
      <div className="grid gap-[10px]">
        <span className="flex items-center gap-[6px] text-[12px] font-semibold text-(--sb-brand-text) [&_svg]:size-[14px] [&_svg]:stroke-[1.75]">
          <SparklesIcon aria-hidden />
          <TextShimmer>{text}</TextShimmer>
        </span>
        {lines > 0 && (
          <div className="grid gap-[8px]" aria-hidden>
            {Array.from({ length: lines }, (_, i) => (
              <Skeleton key={i} className="h-[10px] rounded-[8px]" style={{ width: `${[90, 74, 62, 82, 54][i % 5]}%` }} />
            ))}
          </div>
        )}
      </div>
    )
  } else {
    body = (
      <ol className="grid gap-[8px] text-[12px]">
        {steps.map((s, i) => {
          const status = i < current ? "done" : i === current ? "current" : "pending"
          if (status === "pending") return null
          return (
            <li
              key={i}
              data-status={status}
              aria-current={status === "current" ? "step" : undefined}
              className={cn(
                "flex items-center gap-[8px] [&_svg]:size-[13px] [&_svg]:shrink-0",
                status === "done" ? "text-(--sb-mist)" : "font-semibold text-foreground"
              )}
            >
              {status === "done" ? (
                <span className="grid size-[18px] place-items-center rounded-[6px] bg-(--sb-leaf) text-(--sb-brand-text)">
                  <CheckIcon aria-hidden strokeWidth={2.25} />
                </span>
              ) : (
                <span className="grid size-[18px] place-items-center rounded-[6px] bg-primary text-primary-foreground">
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
        bubble && "rounded-[14px] rounded-bl-[24px] border border-(--sb-vein) bg-card px-[16px] py-[12px] text-card-foreground",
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
