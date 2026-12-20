"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Number Value · Cyanotype Plan
 * Architectural blueprint telemetry readout formatted via Intl.NumberFormat: integer figures set in tabular
 * Space Grotesk (.hb-num), fractional decimals dimmed via .hb-cents, and currency/unit/percent symbols stepped
 * into IBM Plex Mono. Supports reduced-motion-safe count-up animation.
 *   <NumberValue value={128400} format="currency" currency="USD" animate />
 *   <NumberValue value={0.124} format="percent" signDisplay="exceptZero" mono />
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

function renderBlueprintParts(formatter: Intl.NumberFormat, amount: number) {
  return formatter.formatToParts(amount).map((part, idx) => {
    if (part.type === "decimal" || part.type === "fraction") {
      return (
        <span key={idx} data-part={part.type} className="hb-cents font-hb-display text-[0.82em] font-semibold">
          {part.value}
        </span>
      )
    }
    if (part.type === "currency" || part.type === "unit" || part.type === "percentSign" || part.type === "compact") {
      return (
        <span
          key={idx}
          data-part={part.type}
          className="hb-coord text-[0.74em] font-semibold text-(--hb-ink-dim)"
        >
          {part.value}
        </span>
      )
    }
    return (
      <span key={idx} data-part={part.type} className="font-hb-display tracking-[-0.025em]">
        {part.value}
      </span>
    )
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
  /** ISO code for format="currency". */
  currency?: string
  /** Intl unit for format="unit", e.g. "kilobyte", "hour", "kilometer-per-hour". */
  unit?: string
  unitDisplay?: "short" | "long" | "narrow"
  minimumFractionDigits?: number
  maximumFractionDigits?: number
  signDisplay?: Intl.NumberFormatOptions["signDisplay"]
  /** Extra Intl options; win over everything above. */
  options?: Intl.NumberFormatOptions
  /** Count up to `value` on mount and on change. */
  animate?: boolean
  /** Start value of the first count-up. */
  from?: number
  /** Count-up length in ms. */
  duration?: number
  /** Switches to IBM Plex Mono coordinate numerals. */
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
        "hb-num inline-flex items-baseline gap-[0.14em] tabular-nums data-animating:text-(--hb-brand-text) data-mono:font-hb-mono data-mono:tracking-normal",
        className
      )}
      {...props}
    >
      {prefix && (
        <span data-slot="number-value-prefix" className="hb-coord text-(--hb-ink-dim)">
          {prefix}
        </span>
      )}
      {counting ? (
        <>
          <span aria-hidden>{renderBlueprintParts(formatter, display)}</span>
          <span className="sr-only">{finalText}</span>
        </>
      ) : (
        renderBlueprintParts(formatter, value)
      )}
      {suffix && (
        <span data-slot="number-value-suffix" className="hb-coord text-(--hb-ink-dim)">
          {suffix}
        </span>
      )}
    </span>
  )
}

export { NumberValue }
export type { NumberValueFormat }
