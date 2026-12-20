/**
 * NumberValue · Linen Echo
 * Tabular studio numeric formatter (.le-figure) switching between Fragment Mono telemetry
 * readouts and Schibsted Grotesk editorial display numerals (-0.15px / -0.21px tracking).
 */

import * as React from "react"

import { cn } from "@/lib/utils"

function NumberValue({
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
  mono = true,
  scale = "default",
  animate: _animate,
  prefix,
  suffix,
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  value: number
  format?: "number" | "currency" | "percent" | "compact" | "unit"
  locale?: string
  currency?: string
  unit?: string
  unitDisplay?: "short" | "narrow" | "long"
  minimumFractionDigits?: number
  maximumFractionDigits?: number
  signDisplay?: Intl.NumberFormatOptions["signDisplay"]
  options?: Intl.NumberFormatOptions
  mono?: boolean
  scale?: "sm" | "default" | "display" | "hero"
  animate?: boolean
  prefix?: React.ReactNode
  suffix?: React.ReactNode
}) {
  const formatted = React.useMemo(() => {
    const cfg: Intl.NumberFormatOptions = {
      minimumFractionDigits,
      maximumFractionDigits,
      signDisplay,
      ...options,
    }
    if (format === "currency") Object.assign(cfg, { style: "currency", currency })
    else if (format === "percent") cfg.style = "percent"
    else if (format === "compact") cfg.notation = "compact"
    else if (format === "unit" && unit) Object.assign(cfg, { style: "unit", unit, unitDisplay })
    try {
      return new Intl.NumberFormat(locale, cfg).format(value)
    } catch {
      return String(value)
    }
  }, [value, format, locale, currency, unit, unitDisplay, minimumFractionDigits, maximumFractionDigits, signDisplay, options])

  return (
    <span
      data-slot="number-value"
      data-scale={scale}
      className={cn(
        "le-figure inline-flex items-baseline gap-[2px] text-foreground",
        scale === "sm" && "text-[12px] leading-[16px] tracking-[0.03px]",
        scale === "default" && "text-[14px] leading-[20px]",
        scale === "display" && "le-display-page",
        scale === "hero" && "le-display-hero",
        mono && scale !== "display" && scale !== "hero" ? "font-le-mono" : "font-le-sans",
        className
      )}
      {...props}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}

export { NumberValue }
