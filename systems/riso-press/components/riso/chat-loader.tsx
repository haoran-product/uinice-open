import * as React from "react"
import { CheckIcon, Loader2Icon, SparklesIcon } from "lucide-react"

import { Skeleton, TextShimmer } from "@/components/riso/text-shimmer"
import { cn } from "@/lib/utils"

/**
 * ChatLoader · Riso Press
 * Pre-press status indicator in three modes: `dots` (three spot-ink drum dots pulsing in sequence),
 * `shimmer` (11px mono kicker + square skeleton bars), and `steps` (ruled press checklist). `bubble` frames it on a .dr-sheet slip.
 * <ChatLoader variant="steps" steps={["Inspecting plates", "Checking coverage"]} current={1} />
 */
const DRUM_DOTS = ["bg-primary", "bg-(--dr-ink-blue)", "bg-(--dr-ink-yellow)"] as const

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
  /** Accessible status for dots; visible kicker for shimmer. Default "Thinking…". */
  label?: React.ReactNode
  /** shimmer: placeholder bars beneath the kicker. */
  lines?: number
  /** steps: ordered status labels. */
  steps?: React.ReactNode[]
  /** steps: active step index. */
  current?: number
  /** Frame inside a square-cut paper proof slip. */
  bubble?: boolean
}) {
  const caption = label ?? "Thinking…"
  let content: React.ReactNode

  if (variant === "dots") {
    content = (
      <span className="flex h-[20px] items-center gap-[6px]" aria-hidden>
        {DRUM_DOTS.map((ink, i) => (
          <span
            key={ink}
            className={cn("size-[7px] animate-pulse rounded-full [animation-duration:1.2s] motion-reduce:animate-none", ink)}
            style={{ animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </span>
    )
  } else if (variant === "shimmer") {
    content = (
      <div className="grid gap-[10px]">
        <span className="flex items-center gap-[8px] font-dr-mono text-[11px] font-bold tracking-[0.18em] text-muted-foreground uppercase [&_svg]:size-[12px]">
          <SparklesIcon aria-hidden className="text-primary" />
          <TextShimmer>{caption}</TextShimmer>
        </span>
        {lines > 0 && (
          <div className="grid gap-[8px]" aria-hidden>
            {Array.from({ length: lines }, (_, i) => (
              <Skeleton key={i} className="h-[10px]" style={{ width: `${[92, 76, 60, 84, 52][i % 5]}%` }} />
            ))}
          </div>
        )}
      </div>
    )
  } else {
    content = (
      <ol className="grid gap-[8px] font-dr-mono text-[11px] tracking-[0.12em] uppercase">
        {steps.map((step, i) => {
          const state = i < current ? "done" : i === current ? "current" : "pending"
          if (state === "pending") return null
          return (
            <li
              key={i}
              data-status={state}
              aria-current={state === "current" ? "step" : undefined}
              className={cn(
                "flex items-center gap-[8px] [&_svg]:size-[12px] [&_svg]:shrink-0",
                state === "done" ? "text-muted-foreground" : "font-bold text-foreground"
              )}
            >
              {state === "done" ? (
                <CheckIcon aria-hidden className="text-(--dr-spark)" strokeWidth={2.5} />
              ) : (
                <Loader2Icon aria-hidden className="animate-spin text-primary motion-reduce:animate-none" />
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
        "w-fit text-[14px]",
        bubble && "dr-sheet rounded-none border-2 border-(--dr-rule) px-[14px] py-[10px]",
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
