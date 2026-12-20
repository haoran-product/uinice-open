"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Number Value · Helios HUD
 * Telemetry figure readout in tabular Azeret Mono: splits Intl.NumberFormat parts so fractional decimals
 * render dimmed via .hh-cents, currency/unit/percent symbols step down in muted uppercase micro tracking,
 * and animated count-ups lock smoothly (respecting prefers-reduced-motion).
 * Usage: <NumberValue value={128400} format="currency" currency="USD" animate />
 */

type NumberValueFormat = "number" | "currency" | "percent" | "compact" | "unit"

const REDUCED = "(prefers-reduced-motion: reduce)"
const subscribeReduced = (on: () => void) => {
  const mq = window.matchMedia(REDUCED)
  mq.addEventListener("change", on)
  return () => mq.removeEventListener("change", on)
}

function useReducedMotion() {
  return React.useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED).matches, () => false)
}

function renderTelemetryParts(formatter: Intl.NumberFormat, amount: number) {
  return formatter.formatToParts(amount).map((part, idx) => {
    if (part.type === "decimal" || part.type === "fraction") {
      return (
        <span key={idx} data-part={part.type} className="hh-cents text-[0.82em]">
          {part.value}
        </span>
      )
    }
    if (part.type === "currency" || part.type === "unit" || part.type === "percentSign" || part.type === "compact") {
      return (
        <span
          key={idx}
          data-part={part.type}
          className="font-hh-mono text-[0.76em] font-medium tracking-[0.06em] uppercase text-muted-foreground"
        >
          {part.value}
        </span>
      )
    }
    return <React.Fragment key={idx}>{part.value}</React.Fragment>
  })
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

  return (
    <span
      data-slot="number-value"
      data-format={format}
      data-animating={counting || undefined}
      data-mono={mono || undefined}
      className={cn(
        "inline-flex items-baseline gap-[0.15em] font-hh-mono tracking-[-0.01em] tabular-nums data-animating:text-(--hh-brand-text) data-mono:tracking-[0.03em]",
        className
      )}
      {...props}
    >
      {prefix && (
        <span data-slot="number-value-prefix" className="font-hh-mono text-hh-meta uppercase text-muted-foreground">
          {prefix}
        </span>
      )}
      {counting ? (
        <>
          <span aria-hidden>{renderTelemetryParts(formatter, display)}</span>
          <span className="sr-only">{finalText}</span>
        </>
      ) : (
        renderTelemetryParts(formatter, value)
      )}
      {suffix && (
        <span data-slot="number-value-suffix" className="font-hh-mono text-hh-meta uppercase text-muted-foreground">
          {suffix}
        </span>
      )}
    </span>
  )
}

export { NumberValue }
export type { NumberValueFormat }
