"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Map · Terracotta Linen
 * Warm-linen editorial world atlas framed in `.tl-frame` (10px radius, 0.5px hairline) with dashed latitude/longitude
 * graticules, 72×32 warm-stone land dots, terracotta/semantic markers, and a 10px hairline float tooltip.
 *   <Map markers={[{ id: "ldn", lat: 51.5, lng: -0.12, label: "London", value: "3,420 readers", color: 1 }]} />
 */
type MapMarker = {
  id: string
  lat: number
  lng: number
  label: React.ReactNode
  /** Second line in the tooltip, e.g. "1,284 orders". */
  value?: React.ReactNode
  color?: 1 | 2 | 3 | 4 | 5 | "success" | "warning" | "destructive"
  pulse?: boolean
  /** Dot radius in grid cells (default 0.62). */
  size?: number
}

const ATLAS_ROWS: ReadonlyArray<readonly [number, number]> = [
  [0x0007feffa0, 0x0e00001800],
  [0x001fbe7f80, 0x00003ff800],
  [0x8fffefff00, 0x03efffffff],
  [0xcffffe7330, 0x0ffffffffc],
  [0x1fffc70000, 0x0ffffffffe],
  [0x007fe78003, 0x0fffffff10],
  [0x003fff8000, 0x1fffffff80],
  [0x001fff0000, 0x0fffffff00],
  [0x001ffc0000, 0x077bffff40],
  [0x001ff80000, 0x060fffff40],
  [0x000ff80000, 0x0f87fff980],
  [0x0007f00000, 0x03ffffff80],
  [0x0003800000, 0x03ffffff00],
  [0x0001a80000, 0x0ffffcff80],
  [0x0000e00000, 0x07fff39c80],
  [0x0000240000, 0x03ffe1ce80],
  [0x00000f8000, 0x03ffe00080],
  [0x000007e000, 0x003fe00d80],
  [0x000003f800, 0x000fe005c8],
  [0x000001ff00, 0x0007e0000c],
  [0x000001ff00, 0x0007e00004],
  [0x000000ff00, 0x0007e800f0],
  [0x0000007e00, 0x0007e801f8],
  [0x0000007e00, 0x0003d003f8],
  [0x0000003e00, 0x0003c003fc],
  [0x0000001e00, 0x0001c003fc],
  [0x0000003c00, 0x0000000030],
  [0x0000003800, 0x0000000010],
  [0x0000003000, 0x0000000006],
  [0x0000003000, 0x0000000000],
  [0x0000002000, 0x0000000000],
  [0x0000000000, 0x0000000000],
]

const COLS = 72
const ROWS = ATLAS_ROWS.length
const LAT_NORTH = 80
const LAT_RANGE = 140

const LAND_DOTS = (() => {
  const r = 0.34
  let path = ""
  for (let row = 0; row < ROWS; row++) {
    const [hi, lo] = ATLAS_ROWS[row]
    for (let col = 0; col < 36; col++) {
      const bit = 2 ** (35 - col)
      if (Math.floor(hi / bit) % 2 === 1) {
        const cx = col + 0.5 - r
        const cy = row + 0.5
        path += `M${cx} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
      }
      if (Math.floor(lo / bit) % 2 === 1) {
        const cx = col + 36 + 0.5 - r
        const cy = row + 0.5
        path += `M${cx} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
      }
    }
  }
  return path
})()

const STATUS_INK: Record<string, string> = {
  success: "var(--tl-success)",
  warning: "var(--tl-warning)",
  destructive: "var(--destructive)",
}
const inkOf = (c: MapMarker["color"] = 1) => (typeof c === "number" ? `var(--chart-${c})` : STATUS_INK[c])
const coordsOf = (lat: number, lng: number) => ({
  x: ((lng + 180) / 360) * COLS,
  y: ((LAT_NORTH - Math.max(-60, Math.min(LAT_NORTH, lat))) / LAT_RANGE) * ROWS,
})

function DotMap({
  className,
  markers = [],
  "aria-label": ariaLabel = "World map",
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { markers?: MapMarker[] }) {
  const [selected, setSelected] = React.useState<string | null>(null)
  const active = markers.find((m) => m.id === selected)
  const point = active && coordsOf(active.lat, active.lng)

  return (
    <div
      data-slot="map"
      className={cn("tl-frame relative w-full bg-(--tl-linen)/50 p-(--tl-pad-card)", className)}
      {...props}
    >
      <svg viewBox={`0 0 ${COLS} ${ROWS}`} role="img" aria-label={ariaLabel} className="block h-auto w-full overflow-visible">
        <g stroke="var(--tl-hair)" strokeWidth={0.14} strokeDasharray="0.8 1.2">
          <line x1={0} y1={ROWS * 0.25} x2={COLS} y2={ROWS * 0.25} />
          <line x1={0} y1={ROWS * 0.5} x2={COLS} y2={ROWS * 0.5} />
          <line x1={0} y1={ROWS * 0.75} x2={COLS} y2={ROWS * 0.75} />
          <line x1={COLS * 0.25} y1={0} x2={COLS * 0.25} y2={ROWS} />
          <line x1={COLS * 0.5} y1={0} x2={COLS * 0.5} y2={ROWS} />
          <line x1={COLS * 0.75} y1={0} x2={COLS * 0.75} y2={ROWS} />
        </g>
        <path d={LAND_DOTS} className="fill-(--tl-stone)" />
        {markers.map((m) => {
          const p = coordsOf(m.lat, m.lng)
          const r = m.size ?? 0.62
          const desc = [m.label, m.value].filter((v) => typeof v === "string" || typeof v === "number").join(", ")
          return (
            <g
              key={m.id}
              tabIndex={0}
              role="button"
              aria-label={desc || m.id}
              data-slot="map-marker"
              onPointerEnter={() => setSelected(m.id)}
              onPointerLeave={() => setSelected((curr) => (curr === m.id ? null : curr))}
              onFocus={() => setSelected(m.id)}
              onBlur={() => setSelected((curr) => (curr === m.id ? null : curr))}
              className="cursor-pointer outline-none [&:focus-visible>circle:last-child]:stroke-(--tl-focus)"
              style={{ color: inkOf(m.color) }}
            >
              {m.pulse && (
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={r * 1.75}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={0.18}
                  className="tl-pulse-ink motion-reduce:hidden"
                />
              )}
              <circle cx={p.x} cy={p.y} r={r * 2.4} fill="transparent" />
              <circle cx={p.x} cy={p.y} r={r} fill="currentColor" stroke="var(--card)" strokeWidth={0.22} />
            </g>
          )
        })}
      </svg>
      {active && point && (
        <div
          role="tooltip"
          data-slot="map-tooltip"
          className="pointer-events-none absolute z-10 grid -translate-x-1/2 -translate-y-[calc(100%+10px)] gap-[2px] rounded-(--tl-r-card) border-(length:--tl-hair-w) border-(--tl-hair-mid) bg-popover px-(--tl-px-md) py-(--tl-py-md) text-(length:--tl-text-xs) leading-(--tl-leading) whitespace-nowrap text-popover-foreground shadow-tl-float"
          style={{ left: `${(point.x / COLS) * 100}%`, top: `${(point.y / ROWS) * 100}%` }}
        >
          <span className="font-medium text-foreground">{active.label}</span>
          {active.value && <span className="font-tl-mono text-(length:--tl-text-xs) text-(--tl-ink-2) tabular-nums">{active.value}</span>}
        </div>
      )}
    </div>
  )
}

export { DotMap as Map }
export type { MapMarker }
