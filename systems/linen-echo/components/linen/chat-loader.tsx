"use client"

/**
 * ChatLoader · Linen Echo
 * Acoustic equalizer-bar waveform loader (.le-eq-bar), ink text-sweep shimmer, and clean
 * step progression inside a 14px optical-ring card; zero colored status dots.
 */

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function ChatLoader({
  className,
  variant = "wave",
  label = "Drafting curatorial notes...",
  lines = 3,
  steps,
  current = 0,
  bubble = true,
  ...props
}: React.ComponentProps<"div"> & {
  variant?: "dots" | "wave" | "shimmer" | "skeleton" | "steps"
  label?: React.ReactNode
  lines?: number
  steps?: string[]
  current?: number
  bubble?: boolean
}) {
  const body =
    variant === "skeleton" ? (
      <div className="flex w-full max-w-[360px] flex-col gap-[8px]">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "h-[10px] animate-pulse rounded-[6px] bg-(--le-wash-strong)",
              i === lines - 1 ? "w-2/3" : "w-full"
            )}
          />
        ))}
      </div>
    ) : variant === "steps" && steps?.length ? (
      <ol className="flex flex-col gap-[6px]">
        {steps.map((step, i) => {
          const done = i < current
          const active = i === current
          return (
            <li key={step} className="flex items-center gap-[8px] text-[13px] leading-[18px]">
              <span
                className={cn(
                  "le-figure inline-flex size-[18px] items-center justify-center rounded-[5px] font-le-mono text-[10px]",
                  done && "bg-primary text-primary-foreground",
                  active && "border border-foreground text-foreground",
                  !done && !active && "bg-(--le-wash) text-(--le-faint)"
                )}
              >
                {done ? <CheckIcon className="size-[11px]" /> : i + 1}
              </span>
              <span
                className={cn(
                  active ? "le-shimmer-text font-medium" : done ? "text-foreground" : "text-(--le-muted)"
                )}
              >
                {step}
              </span>
            </li>
          )
        })}
      </ol>
    ) : variant === "shimmer" ? (
      <span className="le-shimmer-text text-[13px] leading-[20px] font-medium">{label}</span>
    ) : (
      <div className="flex items-center gap-[10px]">
        <span className="inline-flex h-[16px] items-end gap-[3px]" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              style={{ animationDelay: `${i * 140}ms` }}
              className={cn(
                "le-eq-bar block bg-foreground",
                variant === "dots" ? "h-[6px] w-[3px] rounded-[1px]" : "h-[14px] w-[2px] rounded-full"
              )}
            />
          ))}
        </span>
        {label && <span className="text-[13px] leading-[18px] font-medium text-(--le-muted)">{label}</span>}
      </div>
    )

  return (
    <div
      data-slot="chat-loader"
      data-variant={variant}
      role="status"
      aria-live="polite"
      className={cn(
        "font-le-sans",
        bubble && "le-ring-card inline-flex w-fit rounded-[14px] px-[14px] py-[10px]",
        className
      )}
      {...props}
    >
      {body}
    </div>
  )
}

export { ChatLoader }
