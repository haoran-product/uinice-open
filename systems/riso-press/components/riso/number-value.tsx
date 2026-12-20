"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Number Value · Riso Press
 * A press figure: tabular digits (Intl.NumberFormat), with the currency sign, % and unit set as a raised mono half-size
 * mark beside the figure, like a printed price tag; while counting up the figure carries the 2px blue misregistration ghost.
 * `format`: number · currency · percent (0.124 → 12.4%) · compact · unit. `mono` sets it in Spline Sans Mono (-0.02em).
 *   <NumberValue className="dr-display text-[56px]" value={128400} format="currency" animate />
 */

type NumberValueFormat = "number" | "currency" | "percent" | "compact" | "unit"

/** Parts set as the raised half-size mark next to the figure. */
const PRICE_MARKS = new Set<string>(["currency", "percentSign", "unit", "compact"])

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
  unitDisplay?: Intl.NumberFormatOptions["unitDisplay"]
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
  /** Set the figure in the mono stat face (Spline Sans Mono, tabular, -0.02em) instead of the inherited font. */
  mono?: boolean
  prefix?: React.ReactNode
  suffix?: React.ReactNode
}) {
  const formatter = React.useMemo(() => {
    const presets: Record<NumberValueFormat, Intl.NumberFormatOptions> = {
      number: {},
      currency: { style: "currency", currency },
      percent: { style: "percent", maximumFractionDigits: 1 },
      compact: { notation: "compact", maximumFractionDigits: 1 },
      unit: { style: "unit", unit: unit ?? "byte", unitDisplay },
    }
    return new Intl.NumberFormat(locale, {
      ...presets[format],
      ...(minimumFractionDigits !== undefined && { minimumFractionDigits }),
      ...(maximumFractionDigits !== undefined && { maximumFractionDigits }),
      ...(signDisplay && { signDisplay }),
      ...options,
    })
  }, [format, locale, currency, unit, unitDisplay, minimumFractionDigits, maximumFractionDigits, signDisplay, options])

  const [shown, setShown] = React.useState(animate ? from : value)
  const shownRef = React.useRef(shown)

  React.useEffect(() => {
    const still = !animate || duration <= 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (still) {
      shownRef.current = value
      setShown(value)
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
  }, [value, animate, duration])

  const display = !animate || duration <= 0 ? value : shown
  const counting = display !== value

  return (
    <span
      data-slot="number-value"
      data-format={format}
      data-animating={counting || undefined}
      data-mono={mono || undefined}
      className={cn("tabular-nums", mono && "dr-num", counting && "dr-ghost", className)}
      {...props}
    >
      {prefix}
      <span aria-hidden>
        {formatter.formatToParts(display).map((part, i) =>
          PRICE_MARKS.has(part.type) ? (
            <span key={i} className="px-[2px] align-[0.4em] font-dr-mono text-[0.45em] font-bold tracking-[0.12em] uppercase">
              {part.value}
            </span>
          ) : (
            part.value
          )
        )}
      </span>
      <span className="sr-only">{formatter.format(value)}</span>
      {suffix}
    </span>
  )
}

export { NumberValue }
export type { NumberValueFormat }
