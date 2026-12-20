"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Number Value · Cerulean Air
 * Formatted Intl numeral set in Cerulean Air's Outfit Light tabular geometry (ca-num-xl/lg/md/sm),
 * rendering currency symbols, percent signs, and units as softened 0.65em marks beside the figure
 * with reduced-motion-safe count-up animation.
 */

type NumberValueFormat = "number" | "currency" | "percent" | "compact" | "unit"

const UNIT_PARTS = new Set<string>(["currency", "percentSign", "unit", "compact"])
const REDUCED = "(prefers-reduced-motion: reduce)"
const subscribeReduced = (on: () => void) => {
  const mq = window.matchMedia(REDUCED)
  mq.addEventListener("change", on)
  return () => mq.removeEventListener("change", on)
}

function useReducedMotion() {
  return React.useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED).matches, () => false)
}

function NumberValue({
  className,
  value,
  format = "number",
  size,
  locale = "en-US",
  currency = "USD",
  unit,
  unitDisplay = "short",
  minimumFractionDigits,
  maximumFractionDigits,
  signDisplay,
  options,
  animate = false,
  from = 0,
  duration = 900,
  mono = false,
  prefix,
  suffix,
  ...props
}: Omit<React.ComponentProps<"span">, "children" | "prefix"> & {
  value: number
  format?: NumberValueFormat
  size?: "xl" | "lg" | "md" | "sm"
  locale?: string
  currency?: string
  unit?: string
  unitDisplay?: "short" | "long" | "narrow"
  minimumFractionDigits?: number
  maximumFractionDigits?: number
  signDisplay?: Intl.NumberFormatOptions["signDisplay"]
  options?: Intl.NumberFormatOptions
  animate?: boolean
  from?: number
  duration?: number
  mono?: boolean
  prefix?: React.ReactNode
  suffix?: React.ReactNode
}) {
  const reduced = useReducedMotion()
  const formatter = React.useMemo(() => {
    const base: Intl.NumberFormatOptions =
      format === "currency" ? { style: "currency", currency }
      : format === "percent" ? { style: "percent", maximumFractionDigits: 1 }
      : format === "compact" ? { notation: "compact", maximumFractionDigits: 1 }
      : format === "unit" ? { style: "unit", unit: unit ?? "byte", unitDisplay }
      : {}
    return new Intl.NumberFormat(locale, {
      ...base,
      ...(minimumFractionDigits !== undefined && { minimumFractionDigits }),
      ...(maximumFractionDigits !== undefined && { maximumFractionDigits }),
      ...(signDisplay && { signDisplay }),
      ...options,
    })
  }, [format, locale, currency, unit, unitDisplay, minimumFractionDigits, maximumFractionDigits, signDisplay, options])

  const [shown, setShown] = React.useState(animate ? from : value)
  const shownRef = React.useRef(shown)

  React.useEffect(() => {
    if (!animate || reduced || duration <= 0) {
      shownRef.current = value
      return
    }
    const start = shownRef.current
    const t0 = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration)
      const eased = 1 - (1 - p) ** 3
      const next = p === 1 ? value : start + (value - start) * eased
      shownRef.current = next
      setShown(next)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, animate, reduced, duration])

  const display = !animate || reduced || duration <= 0 ? value : shown
  const finalText = formatter.format(value)
  const counting = display !== value
  const parts = formatter.formatToParts(display)

  return (
    <span
      data-slot="number-value"
      data-format={format}
      data-size={size}
      data-animating={counting || undefined}
      data-mono={mono || undefined}
      className={cn(
        "inline-flex items-baseline gap-[0.04em] font-ca-display font-light tracking-[-0.018em] tabular-nums",
        size === "xl" && "ca-num-xl",
        size === "lg" && "ca-num-lg",
        size === "md" && "ca-num-md",
        size === "sm" && "ca-num-sm",
        mono && "font-ca-mono font-normal tracking-normal",
        className
      )}
      {...props}
    >
      {prefix && <span className="text-[0.68em] font-normal text-(--ca-muted-2)">{prefix}</span>}
      <span aria-hidden>
        {parts.map((part, i) =>
          UNIT_PARTS.has(part.type) ? (
            <span key={i} className="text-[0.68em] font-light text-(--ca-muted-2)">
              {part.value}
            </span>
          ) : (
            part.value
          )
        )}
      </span>
      <span className="sr-only">{finalText}</span>
      {suffix && <span className="text-[0.68em] font-normal text-(--ca-muted-2)">{suffix}</span>}
    </span>
  )
}

export { NumberValue }
export type { NumberValueFormat }
