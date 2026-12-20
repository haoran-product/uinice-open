"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Number Value · Sage Botanica
 * Sage Botanica botanical numeral formatted via `Intl.NumberFormat` in Outfit display (`font-sb-display tabular-nums`).
 * Currency, percent, compact, and unit glyphs step down to quiet `--sb-mist` sans marks while decimal fractions
 * settle into `.sb-cents` (`55%` opacity), matching Sage Botanica's `$99.90` price hierarchy. Supports reduced-motion-safe count-up.
 *   <NumberValue value={128400} format="currency" currency="USD" animate />
 *   <NumberValue value={0.124} format="percent" signDisplay="exceptZero" />
 */

type NumberValueFormat = "number" | "currency" | "percent" | "compact" | "unit"

const UNIT_TOKENS = new Set<string>(["currency", "percentSign", "unit", "compact"])
const FRACTION_TOKENS = new Set<string>(["decimal", "fraction"])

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
  /** Uses JetBrains Mono when true; Outfit tabular numerals otherwise. */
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
        "sb-price inline-flex items-baseline font-sb-display font-semibold tracking-[-0.02em] text-foreground tabular-nums data-mono:font-sb-mono data-mono:tracking-normal",
        className
      )}
      {...props}
    >
      {prefix}
      <span aria-hidden>
        {formatter.formatToParts(display).map((part, i) =>
          UNIT_TOKENS.has(part.type) ? (
            <span
              key={i}
              className="mx-[1px] font-sb-sans text-[0.74em] font-semibold tracking-[0.02em] text-(--sb-mist)"
            >
              {part.value}
            </span>
          ) : FRACTION_TOKENS.has(part.type) ? (
            <span key={i} className="sb-cents text-[0.82em] font-medium">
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
