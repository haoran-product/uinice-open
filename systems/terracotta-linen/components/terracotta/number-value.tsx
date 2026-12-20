"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Number Value · Terracotta Linen
 * Editorial tabular numeric readout powered by Intl.NumberFormat with subdued `.tl-cents` decimals,
 * quiet secondary charcoal unit symbols, optional JetBrains Mono (`mono`), and reduced-motion-safe count-up.
 *   <NumberValue value={14820} mono />
 */
type NumberValueFormat = "number" | "currency" | "percent" | "compact" | "unit"

const UNIT_TOKENS = new Set<string>(["currency", "percentSign", "unit", "compact"])
const FRAC_TOKENS = new Set<string>(["decimal", "fraction"])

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
  unitDisplay?: Intl.NumberFormatOptions["unitDisplay"]
  minimumFractionDigits?: number
  maximumFractionDigits?: number
  signDisplay?: Intl.NumberFormatOptions["signDisplay"]
  options?: Intl.NumberFormatOptions
  animate?: boolean
  from?: number
  duration?: number
  /** Switches the figure to JetBrains Mono (`font-tl-mono`) for editorial tables and indices. */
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
      className={cn("tl-num-readout inline-flex items-baseline gap-[1px] rounded-(--tl-r-xs) leading-[1.25] tracking-[-0.015em] text-foreground tabular-nums", mono && "font-tl-mono", className)}
      {...props}
    >
      {prefix}
      <span aria-hidden>
        {formatter.formatToParts(display).map((part, i) =>
          FRAC_TOKENS.has(part.type) ? (
            <span key={i} className="tl-cents font-tl-mono text-[0.88em] text-(--tl-ink-3)">
              {part.value}
            </span>
          ) : UNIT_TOKENS.has(part.type) ? (
            <span key={i} className="tl-meta mx-[1px] font-tl-mono text-[0.86em] font-normal text-(--tl-ink-2)">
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
