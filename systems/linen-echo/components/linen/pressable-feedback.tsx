"use client"

/**
 * PressableFeedback · Linen Echo
 * Tactile 75ms micro-press wrapper (.le-press) and subtle top hairline PageSweep transition
 * bar calibrated to Linen Echo's cubic-bezier(0.4, 0, 0.2, 1) studio timing.
 */

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

function PressableFeedback({
  className,
  scale = 0.985,
  ripple: _ripple = false,
  disabled = false,
  render,
  style,
  ...props
}: useRender.ComponentProps<"button"> & {
  scale?: number
  ripple?: boolean
  disabled?: boolean
}) {
  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        disabled,
        style: { ["--le-press-scale" as string]: String(scale), ...style },
        className: cn(
          "le-press le-focus inline-flex cursor-pointer items-center justify-center transition-transform duration-[75ms] ease-(--le-ease) disabled:pointer-events-none disabled:opacity-40",
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "pressable-feedback" },
  })
}

function PageSweep({ active, className }: { active: boolean; className?: string }) {
  if (!active) return null
  return (
    <div
      data-slot="page-sweep"
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] overflow-hidden bg-(--le-wash)",
        className
      )}
    >
      <div className="h-full w-1/3 animate-pulse rounded-full bg-primary" />
    </div>
  )
}

function usePageSweep(durationMs = 360) {
  const [active, setActive] = React.useState(false)
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  const trigger = React.useCallback(() => {
    setActive(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setActive(false), durationMs)
  }, [durationMs])

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  return { active, trigger }
}

export { PressableFeedback, PageSweep, usePageSweep }
