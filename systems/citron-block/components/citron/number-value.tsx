"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Number Value · Citron Block
 * Neo-brutal tabular figure formatter (`.cb-figure`) with `Intl.NumberFormat` (`number`, `currency`,
 * `percent`, `compact`, `unit`). Currency/unit/percent symbols step into crisp DM Mono marks and
 * fractional decimals use `.cb-cents`; supports `mono` mode and reduced-motion-safe count-up.
 */

type NumberValueFormat = "number" | "currency" | "percent" | "compact" | "unit"

const SYMBOL_PARTS = new Set<string>(["currency", "percentSign", "unit", "compact"])
const CENTS_PARTS = new Set<string>(["decimal", "fraction"])

const REDUCED = "(prefers-reduced-motion: reduce)"
const subscribeReduced = (on: () => void) => {
  const mq = window.matchMedia(REDUCED)
  mq.addEventListener("change", on)
  return () => mq.removeEventListener("change", on)
}

function useReducedMotion() {
  return React.useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false
  )
}

function NumberValue({
  className,
  value,
  format = "number",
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
      format === "currency"
        ? { style: "currency", currency }
        : format === "percent"
          ? { style: "percent", maximumFractionDigits: 1 }
          : format === "compact"
            ? { notation: "compact", maximumFractionDigits: 1 }
            : format === "unit"
              ? { style: "unit", unit: unit ?? "byte", unitDisplay }
              : {}
    return new Intl.NumberFormat(locale, {
      ...base,
      ...(minimumFractionDigits !== undefined && { minimumFractionDigits }),
      ...(maximumFractionDigits !== undefined && { maximumFractionDigits }),
      ...(signDisplay && { signDisplay }),
      ...options,
    })
  }, [
    format,
    locale,
    currency,
    unit,
    unitDisplay,
    minimumFractionDigits,
    maximumFractionDigits,
    signDisplay,
    options,
  ])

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

  return (
    <span
      data-slot="number-value"
      data-format={format}
      data-animating={counting || undefined}
      data-mono={mono || undefined}
      className={cn(
        "cb-figure inline-flex items-baseline font-extrabold tracking-[-0.03em] text-ink data-mono:font-cb-mono",
        className
      )}
      {...props}
    >
      {prefix}
      <span aria-hidden>
        {formatter.formatToParts(display).map((part, i) =>
          SYMBOL_PARTS.has(part.type) ? (
            <span
              key={i}
              className="mx-[1px] font-cb-mono text-[0.68em] font-bold tracking-[0.02em] text-ink-dim"
            >
              {part.value}
            </span>
          ) : CENTS_PARTS.has(part.type) ? (
            <span key={i} className="cb-cents text-[0.72em] font-bold">
              {part.value}
            </span>
          ) : (
            part.value
          )
        )}
      </span>
      <span className="sr-only">{finalText}</span>
      {suffix}
    </span>
  )
}

export { NumberValue }
export type { NumberValueFormat }
