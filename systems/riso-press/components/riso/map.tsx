"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Map · Riso Press
 * Risograph world atlas plate: 72 × 32 halftone dot raster over hairline latitude/longitude graticules,
 * framed by a 2px top ink rule and square spot-ink markers (`chart-1…5` or status) with .dr-overlay readouts.
 * <Map markers={[{ id: "sg", lat: 1.35, lng: 103.8, label: "Singapore", value: "1,284 runs", color: 1, pulse: true }]} />
 */
type MapMarker = {
  id: string
  lat: number
  lng: number
  label: React.ReactNode
  /** Second line in the proof tooltip. */
  value?: React.ReactNode
  color?: 1 | 2 | 3 | 4 | 5 | "success" | "warning" | "destructive"
  pulse?: boolean
  /** Marker half-size in grid cells (default 0.62). */
  size?: number
}

// 72x32 simplified world land mask encoded as 32 pairs of 36-bit integers (left 36 cols, right 36 cols).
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
  const half = 0.34
  let path = ""
  for (let row = 0; row < ROWS; row++) {
    const [hi, lo] = ATLAS_ROWS[row]
    for (let col = 0; col < 36; col++) {
      const bit = 2 ** (35 - col)
      if (Math.floor(hi / bit) % 2 === 1) {
        path += `M${col + 0.5 - half} ${row + 0.5 - half}h${half * 2}v${half * 2}h${-half * 2}z`
      }
      if (Math.floor(lo / bit) % 2 === 1) {
        const c2 = col + 36
        path += `M${c2 + 0.5 - half} ${row + 0.5 - half}h${half * 2}v${half * 2}h${-half * 2}z`
      }
    }
  }
  return path
})()

const STATUS_INK: Record<string, string> = {
  success: "var(--dr-spark)",
  warning: "var(--dr-warning)",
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
      className={cn("relative w-full border-y-2 border-(--dr-rule) bg-card py-[10px]", className)}
      {...props}
    >
      <svg viewBox={`0 0 ${COLS} ${ROWS}`} role="img" aria-label={ariaLabel} className="block h-auto w-full overflow-visible">
        <g stroke="var(--dr-rule)" strokeOpacity={0.2} strokeWidth={0.14}>
          <line x1={0} y1={ROWS * 0.25} x2={COLS} y2={ROWS * 0.25} />
          <line x1={0} y1={ROWS * 0.5} x2={COLS} y2={ROWS * 0.5} />
          <line x1={0} y1={ROWS * 0.75} x2={COLS} y2={ROWS * 0.75} />
          <line x1={COLS * 0.25} y1={0} x2={COLS * 0.25} y2={ROWS} />
          <line x1={COLS * 0.5} y1={0} x2={COLS * 0.5} y2={ROWS} />
          <line x1={COLS * 0.75} y1={0} x2={COLS * 0.75} y2={ROWS} />
        </g>
        <path d={LAND_DOTS} className="fill-foreground/25" />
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
              className="cursor-pointer outline-none [&:focus-visible>rect:last-child]:stroke-(--dr-ink-blue)"
              style={{ color: inkOf(m.color) }}
            >
              {m.pulse && (
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={r * 1.1}
                  fill="currentColor"
                  className="dr-ping origin-center [transform-box:fill-box] motion-reduce:hidden"
                />
              )}
              <circle cx={p.x} cy={p.y} r={r * 2.4} fill="transparent" />
              <rect
                x={p.x - r}
                y={p.y - r}
                width={r * 2}
                height={r * 2}
                fill="currentColor"
                stroke="var(--card)"
                strokeWidth={0.24}
              />
            </g>
          )
        })}
      </svg>
      {active && point && (
        <div
          role="tooltip"
          data-slot="map-tooltip"
          className="dr-overlay pointer-events-none absolute z-10 grid -translate-x-1/2 -translate-y-[calc(100%+10px)] gap-[2px] rounded-none px-[10px] py-[6px] whitespace-nowrap"
          style={{ left: `${(point.x / COLS) * 100}%`, top: `${(point.y / ROWS) * 100}%` }}
        >
          <span className="dr-label text-foreground">{active.label}</span>
          {active.value && <span className="dr-num text-[11px] font-bold text-(--dr-brand-text)">{active.value}</span>}
        </div>
      )}
    </div>
  )
}

export { DotMap as Map }
export type { MapMarker }
