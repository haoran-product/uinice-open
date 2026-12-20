"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Number Value · Carbon Edge
 * Tabular IBM Carbon numeric readout (.ce-num) formatted via Intl.NumberFormat (number, currency, percent, compact, unit) with optional IBM Plex Mono lock (`mono`) and reduced-motion-aware count-up animation.
 *   <NumberValue value={128400} format="currency" currency="USD" animate />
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
  duration = 700,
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
  /** Locks the readout to IBM Plex Mono with Carbon +0.32px tracking. */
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
        "ce-num inline-flex items-baseline gap-0.5 font-ce-sans leading-none font-normal tracking-normal text-foreground data-mono:font-ce-mono data-mono:text-[0.95em] data-mono:tracking-[0.32px]",
        className
      )}
      {...props}
    >
      {prefix != null && <span className="text-(--ce-ink-secondary)">{prefix}</span>}
      {counting ? (
        <>
          <span aria-hidden>{formatter.format(display)}</span>
          <span className="sr-only">{finalText}</span>
        </>
      ) : (
        finalText
      )}
      {suffix != null && <span className="text-(--ce-ink-secondary)">{suffix}</span>}
    </span>
  )
}

export { NumberValue }
export type { NumberValueFormat }
