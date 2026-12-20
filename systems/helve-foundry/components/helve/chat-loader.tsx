import * as React from "react"
import { CheckIcon, Loader2Icon, SparklesIcon } from "lucide-react"

import { Skeleton, TextShimmer } from "@/components/helve/text-shimmer"
import { cn } from "@/lib/utils"

/**
 * ChatLoader · Helve Foundry
 * Foundry status indicator in three modes: `dots` (three square-cut ink registration blocks), `shimmer`
 * (IBM Plex Mono kicker over hairline-framed Skeleton proof bars), and `steps` (numbered 01 ledger
 * checklist). `bubble` frames it inside a 1px hairline .ha-callout-plate.
 */
const INK_BLOCKS = [
  "bg-foreground",
  "border border-foreground bg-primary",
  "bg-(--ha-dim)",
] as const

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
  const caption = label ?? "Thinking…"
  let content: React.ReactNode

  if (variant === "dots") {
    content = (
      <span className="flex h-[22px] items-center gap-[8px]" aria-hidden>
        <span className="flex items-center gap-[5px]">
          {INK_BLOCKS.map((tone, i) => (
            <span
              key={tone}
              className={cn("size-[7px] animate-pulse rounded-(--ha-ctl-r) [animation-duration:1.1s] motion-reduce:animate-none", tone)}
              style={{ animationDelay: `${i * 0.16}s` }}
            />
          ))}
        </span>
        <span className="ha-index font-ha-mono text-[10px] text-(--ha-dim)">LIVE</span>
      </span>
    )
  } else if (variant === "shimmer") {
    content = (
      <div className="grid gap-[10px]">
        <span className="ha-meta flex items-center gap-[8px] ha-hair-b pb-[6px] font-ha-mono text-[11px] text-(--ha-dim) [&_svg]:size-[13px] [&_svg]:stroke-[1.5]">
          <SparklesIcon aria-hidden className="text-foreground" />
          <TextShimmer>{caption}</TextShimmer>
        </span>
        {lines > 0 && (
          <div className="grid gap-[8px]" aria-hidden>
            {Array.from({ length: lines }, (_, i) => (
              <Skeleton key={i} className="h-[10px]" style={{ width: `${[92, 76, 62, 84, 54][i % 5]}%` }} />
            ))}
          </div>
        )}
      </div>
    )
  } else {
    content = (
      <ol className="grid divide-y divide-(--ha-hair) border-t border-(--ha-hair) font-ha-mono text-[12px]">
        {steps.map((step, i) => {
          const state = i < current ? "done" : i === current ? "current" : "pending"
          if (state === "pending") return null
          return (
            <li
              key={i}
              data-status={state}
              aria-current={state === "current" ? "step" : undefined}
              className={cn(
                "flex items-center gap-[10px] py-[7px] first:pt-0 last:pb-0 [&_svg]:size-[13px] [&_svg]:shrink-0 [&_svg]:stroke-[1.5]",
                state === "done" ? "text-(--ha-dim)" : "font-semibold text-foreground"
              )}
            >
              <span aria-hidden className="ha-index ha-num text-[10px] text-(--ha-dim)">
                {String(i + 1).padStart(2, "0")}
              </span>
              {state === "done" ? (
                <CheckIcon aria-hidden className="text-success" strokeWidth={2.25} />
              ) : (
                <Loader2Icon aria-hidden className="animate-spin text-foreground motion-reduce:animate-none" />
              )}
              {state === "current" ? <TextShimmer>{step}</TextShimmer> : <span>{step}</span>}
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
        "w-fit text-[15px]",
        bubble && "ha-callout-plate rounded-(--ha-ctl-r) border border-(--ha-hair) bg-card px-[16px] py-[12px]",
        bubble && variant === "shimmer" && lines > 0 && "w-full max-w-[88%]",
        !bubble && variant === "shimmer" && lines > 0 && "w-full",
        className
      )}
      {...props}
    >
      {content}
      {variant === "dots" && <span className="sr-only">{caption}</span>}
    </div>
  )
}

export { ChatLoader }
