/**
 * ChartTooltip · Linen Echo
 * 12px-radius floating telemetry readout card elevated by the 6-layer shadow stack (.le-float-6),
 * pairing 8px 2px-radius square legend swatches (.le-swatch-sq) with tabular Fragment Mono values.
 */

import * as React from "react"

import { cn } from "@/lib/utils"

type ChartTooltipRow = {
  label: React.ReactNode
  value: React.ReactNode
  color?: string
  shape?: "square" | "line" | "dashed"
}

function ChartTooltipKey({
  color = "var(--chart-1)",
  shape = "square",
}: {
  color?: string
  shape?: ChartTooltipRow["shape"]
}) {
  if (shape === "line" || shape === "dashed") {
    return (
      <span
        aria-hidden="true"
        className="inline-block w-[12px] shrink-0"
        style={{
          borderTopWidth: 2,
          borderTopStyle: shape === "dashed" ? "dashed" : "solid",
          borderTopColor: color,
        }}
      />
    )
  }
  return (
    <span
      aria-hidden="true"
      className="le-swatch-sq"
      style={{ backgroundColor: color }}
    />
  )
}

function ChartTooltip({
  className,
  title,
  rows,
  total,
  footer,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode
  rows: ChartTooltipRow[]
  total?: React.ReactNode
  footer?: React.ReactNode
}) {
  return (
    <div
      data-slot="chart-tooltip"
      className={cn(
        "le-float-6 flex min-w-[168px] flex-col gap-[6px] rounded-[12px] px-[12px] py-[10px] font-le-sans text-[12px] leading-[16px]",
        className
      )}
      {...props}
    >
      {title && (
        <div className="border-b border-(--le-hair) pb-[6px] font-medium text-foreground">{title}</div>
      )}
      <div className="flex flex-col gap-[4px]">
        {rows.map((row, i) => (
          <div key={i} className="flex items-center justify-between gap-[14px]">
            <span className="flex min-w-0 items-center gap-[6px] text-(--le-muted)">
              <ChartTooltipKey color={row.color} shape={row.shape} />
              <span className="truncate">{row.label}</span>
            </span>
            <span className="le-figure shrink-0 font-le-mono font-normal text-foreground">
              {row.value}
            </span>
          </div>
        ))}
      </div>
      {total !== undefined && (
        <div className="flex items-center justify-between gap-[14px] border-t border-(--le-hair) pt-[6px] font-medium text-foreground">
          <span>Total</span>
          <span className="le-figure font-le-mono">{total}</span>
        </div>
      )}
      {footer && <div className="text-[11px] text-(--le-faint)">{footer}</div>}
    </div>
  )
}

export { ChartTooltip, ChartTooltipKey, type ChartTooltipRow }
