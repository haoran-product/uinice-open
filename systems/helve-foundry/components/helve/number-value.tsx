"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Number Value · Helve Foundry
 * Swiss ledger figure formatted with Intl.NumberFormat.formatToParts: integer digits align in .ha-num tabular
 * columns, fractional digits drop into .ha-cents muted mono, and currency/percent/unit symbols print in raised
 *  IBM Plex Mono. Optional count-up respects prefers-reduced-motion.
 *   <NumberValue value={128400} format="currency" currency="USD" animate />
 */

type NumberValueFormat = "number" | "currency" | "percent" | "compact" | "unit"

const UNIT_KINDS = new Set(["currency", "percentSign", "unit", "compact"])
const FRAC_KINDS = new Set(["decimal", "fraction"])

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
  duration = 650,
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
  unitDisplay?: Intl.NumberFormatOptions["unitDisplay"]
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
  const formatter = React.useMemo(() => {
    const modeMap: Record<NumberValueFormat, Intl.NumberFormatOptions> = {
      number: {},
      currency: { style: "currency", currency },
      percent: { style: "percent", maximumFractionDigits: 1 },
      compact: { notation: "compact", maximumFractionDigits: 1 },
      unit: { style: "unit", unit: unit ?? "byte", unitDisplay },
    }
    return new Intl.NumberFormat(locale, {
      ...modeMap[format],
      ...(minimumFractionDigits !== undefined && { minimumFractionDigits }),
      ...(maximumFractionDigits !== undefined && { maximumFractionDigits }),
      ...(signDisplay && { signDisplay }),
      ...options,
    })
  }, [format, locale, currency, unit, unitDisplay, minimumFractionDigits, maximumFractionDigits, signDisplay, options])

  const [shown, setShown] = React.useState(animate ? from : value)
  const cursorRef = React.useRef(shown)

  React.useEffect(() => {
    const staticMode = !animate || duration <= 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (staticMode) {
      cursorRef.current = value
      setShown(value)
      return
    }
    const start = cursorRef.current
    const t0 = performance.now()
    let frame = 0
    const step = (now: number) => {
      const ratio = Math.min(1, (now - t0) / duration)
      const eased = 1 - (1 - ratio) ** 3
      const next = ratio === 1 ? value : start + (value - start) * eased
      cursorRef.current = next
      setShown(next)
      if (ratio < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [value, animate, duration])

  const current = !animate || duration <= 0 ? value : shown
  const ticking = current !== value

  return (
    <span
      data-slot="number-value"
      data-format={format}
      data-animating={ticking || undefined}
      data-mono={mono || undefined}
      className={cn(
        "ha-num ha-display inline-flex items-baseline border-b border-transparent ha-metric-value font-ha-display font-bold tracking-[-0.03em] text-foreground transition-colors duration-(--ha-quick) data-animating:border-b-primary data-animating:text-(--ha-brand-text) data-mono:font-ha-mono data-mono:font-semibold data-mono:tracking-[-0.01em]",
        className
      )}
      {...props}
    >
      {prefix}
      <span aria-hidden className="inline-flex items-baseline gap-[1px]">
        {formatter.formatToParts(current).map((token, idx) =>
          UNIT_KINDS.has(token.type) ? (
            <span
              key={idx}
              className="ha-unit-tag px-[3px] align-[0.26em] font-ha-mono text-[0.62em] leading-none font-semibold text-(--ha-dim)"
            >
              {token.value}
            </span>
          ) : FRAC_KINDS.has(token.type) ? (
            <span key={idx} className="ha-cents font-ha-mono text-[0.6em] font-normal tracking-normal text-(--ha-dim)">
              {token.value}
            </span>
          ) : (
            token.value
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
